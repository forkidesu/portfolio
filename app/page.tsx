import { Button } from "@/components/ui/button";

// This is a Server Component (the default in the App Router): it renders on the server,
// and no JavaScript for it is sent to the browser. Session 3 replaces this with the real hero.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <p className="text-sm font-medium text-primary">Portfolio — under construction</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Hi, I&apos;m Osama.</h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        Backend developer (Node.js / TypeScript) and Software Engineering student at SUST. The
        full site is on its way.
      </p>
      <div>
        <Button
          size="lg"
          nativeButton={false}
          render={<a href="https://github.com/forkidesu" />}
        >
          GitHub
        </Button>
      </div>
    </main>
  );
}
