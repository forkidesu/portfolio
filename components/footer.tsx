import { GithubIcon,LinkedinIcon} from "./icons";

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}
export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6 text-sm text-muted-foreground">
        <p>© <CurrentYear /> Osama</p>
        <div className="flex gap-4">
          <a href="https://github.com/forkidesu" aria-label="GitHub" className="hover:text-foreground">
            <GithubIcon className="size-5" />
          </a>
          <a href="https://linkedin.com/in/osama-ahmed-6222a52b7" aria-label="LinkedIn" className="hover:text-foreground">
            <LinkedinIcon className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
