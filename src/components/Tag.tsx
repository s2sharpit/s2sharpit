export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="glass glass-chip inline-flex items-center px-3 py-1 text-xs font-medium text-foreground/80 select-none">
      {children}
    </span>
  );
}
