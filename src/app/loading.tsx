export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        <p className="text-xs uppercase tracking-[0.35em] text-muted">
          Loading JBB Empire
        </p>
      </div>
    </div>
  );
}
