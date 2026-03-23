'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/Logo';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/support', label: 'Support' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const NavContent = () => (
    <nav className={cn("flex flex-col gap-4 text-lg font-medium lg:flex-row lg:items-center lg:gap-5 lg:text-sm", isMobile && "p-6")}>
      {navLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            'transition-colors hover:text-foreground',
            pathname === href ? 'text-foreground font-semibold' : 'text-muted-foreground'
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
  
  return (
    <header className="sticky top-0 z-50 flex h-20 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-6">
          <Logo />
          {!isMobile && <NavContent />}
        </div>
        {isMobile && (
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                 <div className="mb-6">
                    <Logo />
                  </div>
                <NavContent />
              </SheetContent>
            </Sheet>
          </div>
        )}
      </div>
    </header>
  );
}
