export default function Loading() {
  return (
    <div className="py-12 animate-pulse">
      <div className="h-10 w-64 rounded bg-neutral-800" />
      <div className="mt-4 h-5 w-96 rounded bg-neutral-800" />
      <div className="mt-8 space-y-4">
        <div className="h-20 rounded bg-neutral-800" />
        <div className="h-20 rounded bg-neutral-800" />
      </div>
    </div>
  );
}
