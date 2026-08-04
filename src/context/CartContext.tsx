import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { CartLine, MenuItem } from "../types";

interface CartState {
  lines: CartLine[];
}

type CartAction =
  | { type: "ADD"; item: MenuItem; quantity?: number }
  | { type: "REMOVE"; id: string }
  | { type: "SET_QUANTITY"; id: string; quantity: number }
  | { type: "CLEAR" };

const STORAGE_KEY = "flame-grill-cart";

function loadInitialState(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { lines: JSON.parse(raw) as CartLine[] };
  } catch {
    // ignore malformed local storage
  }
  return { lines: [] };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.lines.find((l) => l.item.id === action.item.id);
      const qty = action.quantity ?? 1;
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.item.id === action.item.id
              ? { ...l, quantity: l.quantity + qty }
              : l,
          ),
        };
      }
      return { lines: [...state.lines, { item: action.item, quantity: qty }] };
    }
    case "REMOVE":
      return { lines: state.lines.filter((l) => l.item.id !== action.id) };
    case "SET_QUANTITY": {
      if (action.quantity <= 0) {
        return { lines: state.lines.filter((l) => l.item.id !== action.id) };
      }
      return {
        lines: state.lines.map((l) =>
          l.item.id === action.id ? { ...l, quantity: action.quantity } : l,
        ),
      };
    }
    case "CLEAR":
      return { lines: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  lines: CartLine[];
  addItem: (item: MenuItem, quantity?: number) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines));
  }, [state.lines]);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = state.lines.reduce(
      (sum, l) => sum + l.item.price * l.quantity,
      0,
    );
    const itemCount = state.lines.reduce((sum, l) => sum + l.quantity, 0);
    return {
      lines: state.lines,
      addItem: (item, quantity) => dispatch({ type: "ADD", item, quantity }),
      removeItem: (id) => dispatch({ type: "REMOVE", id }),
      setQuantity: (id, quantity) =>
        dispatch({ type: "SET_QUANTITY", id, quantity }),
      clearCart: () => dispatch({ type: "CLEAR" }),
      subtotal,
      itemCount,
    };
  }, [state.lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
