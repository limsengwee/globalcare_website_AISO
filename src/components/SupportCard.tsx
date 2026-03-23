'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MaintenanceModal } from '@/components/layout/MaintenanceModal';

interface SupportCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  href?: string;
}

export function SupportCard({ icon, title, description, buttonText, href }: SupportCardProps) {
  const ButtonContent = () => {
    if (href) {
      return (
        <Button asChild variant="outline" className="w-full">
          <Link href={href}>{buttonText}</Link>
        </Button>
      );
    }

    return (
      <MaintenanceModal 
        trigger={<Button variant="outline" className="w-full">{buttonText}</Button>}
      />
    );
  };

  return (
    <Card className="flex flex-col text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="items-center">
        <div className="mb-3 text-primary">{icon}</div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow p-4 pt-0">
        <p className="text-muted-foreground flex-grow text-sm">{description}</p>
        <div className="mt-auto pt-4">
           <ButtonContent />
        </div>
      </CardContent>
    </Card>
  );
}
