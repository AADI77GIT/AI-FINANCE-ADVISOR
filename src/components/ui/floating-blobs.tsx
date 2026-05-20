export function FloatingBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 top-12 h-80 w-80 animate-float rounded-full bg-[#FFE4E1]/60 blur-3xl" />
      <div className="absolute -right-28 top-36 h-96 w-96 animate-float rounded-full bg-[#E6E6FA]/60 blur-3xl [animation-delay:1.4s]" />
      <div className="absolute bottom-10 left-1/3 h-72 w-72 animate-float rounded-full bg-[#E8EFE8]/60 blur-3xl [animation-delay:2.4s]" />
    </div>
  );
}
