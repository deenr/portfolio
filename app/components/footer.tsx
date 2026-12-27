export function Footer() {
  return (
    <footer className="w-full py-8 sm:py-16 text-[var(--muted-foreground)] text-xs sm:text-sm font-mono flex flex-row flex-wrap justify-between items-center gap-x-4 gap-y-2 mt-auto">
      <div className="flex flex-row gap-4">
        <a
          className="hover:text-foreground hover:underline underline-offset-[3px] transition-colors duration-150"
          href="mailto:reymen@outlook.be"
        >
          email
        </a>
        <a
          className="hover:text-foreground hover:underline underline-offset-[3px] transition-colors duration-150"
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.linkedin.com/in/dean-reymen"
        >
          linkedin
        </a>
        <a
          className="hover:text-foreground hover:underline underline-offset-[3px] transition-colors duration-150"
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/deenr"
        >
          github
        </a>
      </div>
      <span>© {new Date().getFullYear()} dean reymen</span>
    </footer>
  );
}
