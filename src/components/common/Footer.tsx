import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter } from "lucide-react";

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export function Footer() {
  return (
    <footer style={{ backgroundColor: '#E0F2F7' }} className="text-secondary-foreground">
      <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="relative h-20 w-[400px] bg-transparent">
              <Image
                src="/images/linguahub_logo_footer_bg.png"
                alt="Caro's Conversation Corner Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <p className="mt-4 text-sm">
              Your friendly corner for language and conversation.
            </p>
            <div className="flex space-x-4 mt-4">
              <Link href="#" className="hover:text-primary"><Instagram className="h-6 w-6" /></Link>
              <Link href="#" className="hover:text-primary"><Facebook className="h-6 w-6" /></Link>
              <Link href="#" className="hover:text-primary"><Twitter className="h-6 w-6" /></Link>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-headline text-lg font-semibold">Contact Us</h3>
            <address className="mt-4 space-y-2 text-sm not-italic">
              <p>123 Calle, El Poblado</p>
              <p>Medellín, Colombia</p>
              <p>Email: <a href="mailto:hola@caroscorner.co" className="hover:text-primary">hola@caroscorner.co</a></p>
              <p>Phone: <a href="tel:+571234567890" className="hover:text-primary">+57 (123) 456-7890</a></p>
            </address>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm">
          <p>&copy; 2025 Caro's Conversation Corner. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
