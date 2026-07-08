export default function AIAdvicePage() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#4c328a]/10">
          <svg
            className="h-9 w-9 text-[#4c328a]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
            />
          </svg>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-foreground mb-3">
          Coming Soon...
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Our AI college advisor is currently in development. Check back soon for
          personalized college guidance powered by artificial intelligence.
        </p>
      </div>
    </main>
  );
}
