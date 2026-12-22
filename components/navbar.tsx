const links = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];


export function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
          <nav className="mx-auto flex h-16 justify-center w-full max-w-5xl items-center px-6">
            <ul className="flex gap-6 text-sm" >
            <a href="#" className="font-semibold">About </a>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className=" text-center font-semibold transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>
      );
}
