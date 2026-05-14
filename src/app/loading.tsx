export default function Loading() {
  return (
    <section className="relative isolate flex min-h-[60svh] items-center justify-center px-6">
      <div className="relative mx-auto w-full max-w-3xl">
        <div className="space-y-6">
          <div className="glass relative h-8 w-32 overflow-hidden rounded-full">
            <div
              aria-hidden
              className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-ink/15 to-transparent"
            />
          </div>
          <div className="glass relative h-20 w-full overflow-hidden rounded-3xl">
            <div
              aria-hidden
              className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-ink/15 to-transparent"
            />
          </div>
          <div className="glass relative h-64 w-full overflow-hidden rounded-3xl">
            <div
              aria-hidden
              className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-ink/15 to-transparent"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="glass relative h-40 overflow-hidden rounded-3xl"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-ink/15 to-transparent"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
