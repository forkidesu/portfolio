import { GithubIcon,LinkedinIcon} from "./icons";
import { ShowAtEnd } from "./show-at-end";

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

// The navbar's twin: a bubble that grows out of the bottom edge instead of the top.
// It only comes up on the last section.
// Only the bubble itself takes clicks, so the page beside it still works.
export function Footer() {
  const link =
    "grid size-10 place-items-center outline-none transition-colors hover:text-muted-foreground focus-visible:text-muted-foreground";
  return (
    <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center [view-transition-name:footer]">
      <ShowAtEnd className="flex h-12 items-center gap-3 rounded-t-2xl border border-b-0 bg-card pr-3 pl-6 font-heading text-xs font-semibold">
        <p>© <CurrentYear /> Osama Ahmed</p>
        <div className="flex">
          <a href="https://github.com/forkidesu" aria-label="GitHub" className={link}>
            <GithubIcon className="size-5" />
          </a>
          <a href="https://linkedin.com/in/osama-ahmed-6222a52b7" aria-label="LinkedIn" className={link}>
            <LinkedinIcon className="size-5" />
          </a>
        </div>
      </ShowAtEnd>
    </footer>
  );
}
