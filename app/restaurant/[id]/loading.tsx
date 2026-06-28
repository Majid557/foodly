export default function Loading() {
  return (
    <div className="mx-auto max-w-4xl animate-pulse px-6 py-16">
      <div className="h-4 w-24 bg-paper/10" />
      <div className="mt-4 h-12 w-2/3 bg-paper/10" />
      <div className="mt-3 h-4 w-1/2 bg-paper/10" />
      <div className="mt-10 space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-16 bg-paper/5" />
        ))}
      </div>
    </div>
  );
}
