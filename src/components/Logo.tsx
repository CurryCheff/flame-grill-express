export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-label="Flame Grill Express logo"
    >
      <path
        fill="var(--color-mustard)"
        d="M12 2c-1.4 2.3-3.2 3.9-4.6 5.8C6.1 9.4 5.5 11 5.5 12.8c0 4 2.9 7.2 6.5 7.2s6.5-3.2 6.5-7.2c0-2-.8-3.6-2-5-.2 1.8-1 3.1-2.1 3.1-.9 0-1.4-.8-1.1-2 .5-1.9.2-4.4-1.3-6.9Z"
      />
      <path
        fill="var(--color-primary)"
        d="M12.3 10.2c-1.1 1.7-2 3-2 4.7 0 1.9 1.1 3.3 2.6 3.3s2.6-1.4 2.6-3.3c0-1-.4-1.7-.9-2.3 0 .7-.4 1.2-1 1.2-.5 0-.8-.4-.6-1.1.3-1 .1-1.9-.7-2.5Z"
      />
    </svg>
  );
}
