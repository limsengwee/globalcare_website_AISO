'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export interface SolutionModalProps {
  title: string;
  image: string;
  imageHint: string;
  description: string;
  features: {
    icon: React.ReactNode;
    title: string;
    description: string;
  }[];
}

export function SolutionModal({ title, image, imageHint, description, features }: SolutionModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">Learn More</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <div className="p-4">
          <div className="flex flex-col justify-center">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold font-headline">{title}</DialogTitle>
            </DialogHeader>
            <DialogDescription className="mt-4 text-base text-muted-foreground">
              {description}
            </DialogDescription>
          </div>
        </div>
        <div className="px-4 pb-4">
            <h3 className="text-lg font-semibold mt-6 mb-4">Key Features</h3>
            <div className="grid grid-cols-1 gap-6">
                {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0">{feature.icon}</div>
                        <div>
                            <h4 className="font-semibold">{feature.title}</h4>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
