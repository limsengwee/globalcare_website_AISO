'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MaintenanceModal } from '@/components/layout/MaintenanceModal';
import { SolutionModal, SolutionModalProps } from '@/components/SolutionModal';

interface ProductCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  modalContent: SolutionModalProps | null;
}

export function ProductCard({ icon, title, description, modalContent }: ProductCardProps) {
  return (
    <Card className="flex flex-col text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="items-center">
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow p-4 pt-0">
        <p className="text-muted-foreground flex-grow">{description}</p>
        <div className="mt-auto pt-4">
          {modalContent ? (
            <SolutionModal {...modalContent} />
          ) : (
            <MaintenanceModal 
              trigger={<Button variant="outline" className="w-full">Learn More</Button>}
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
