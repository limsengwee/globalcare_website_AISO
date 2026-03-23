import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex flex-col items-start" aria-label="Globalcare Home">
      <span className="text-xl font-bold tracking-tight text-foreground">
        Globalcare
      </span>
       <span className="text-xs font-light text-muted-foreground -mt-1">
        Innovate to Build a Better World
      </span>
    </Link>
  );
}
