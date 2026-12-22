import { GithubIcon,LinkedinIcon} from "./icons";

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

// The navbar's twin: a bubble that grows out of the bottom edge instead of the top.
export function Footer() {
  const link =
    "grid size-10 place-items-center outline-none transition-colors hover:text-muted-foreground focus-visible:text-muted-foreground";
  return (
    <footer className="flex h-16 items-end justify-center">
      <div className="flex h-12 items-center gap-3 rounded-t-2xl border border-b-0 bg-card/90 pr-3 pl-6 font-heading text-xs font-semibold">
        <p>© <CurrentYear /> Osama</p>
        <div className="flex">
          <a href="https://github.com/forkidesu" aria-label="GitHub" className={link}>
            <GithubIcon className="size-5" />
          </a>
          <a href="https://linkedin.com/in/osama-ahmed-6222a52b7" aria-label="LinkedIn" className={link}>
            <LinkedinIcon className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
