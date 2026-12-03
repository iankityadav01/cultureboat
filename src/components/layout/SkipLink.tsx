export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-coral-accessible focus:text-on-primary focus:px-6 focus:py-2 focus:font-label focus:text-label-md focus:shadow-lg"
    >
      Skip to content
    </a>
  );
}
