export type Category = "starters" | "mains" | "sides" | "drinks";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image?: string;
  popular?: boolean;
}

export interface CartLine {
  item: MenuItem;
  quantity: number;
}
