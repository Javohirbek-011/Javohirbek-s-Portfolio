export default function Badge({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-accent-light text-accent-text border border-accent/20',
    outline: 'bg-transparent border border-border text-ink-muted',
    solid: 'bg-accent text-white',
  };
  return (
    <span className={`inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full ${variants[variant]}`}>
      {children}
    </span>
  );
}
