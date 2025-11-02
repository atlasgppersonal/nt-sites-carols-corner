import Link from "next/link";
import { Logo } from "./Logo";

const navLinks = [
  { href: "/services/language-classes", label: "Classes" },
  { href: "/services/after-school", label: "After-School" },
  { href: "/services/co-working", label: "Co-working" },
  { href: "/services/camps", label: "Camps" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="border-b" style={{ backgroundColor: '#C8E6C9' }}>
      <div className="container mx-auto flex h-28 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo container */}
        <div>
          <Link href="/">
            <Logo />
          </Link>
        </div>
        
        {/* Navigation container */}
        <nav>
          <ul className="flex items-center space-x-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-lg font-medium text-gray-600 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
