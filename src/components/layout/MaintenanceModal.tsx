'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface MaintenanceModalProps {
  trigger: React.ReactNode;
}

export function MaintenanceModal({ trigger }: MaintenanceModalProps) {
  const [open, setOpen] = useState(false);
  const modalImage = PlaceHolderImages.find((img) => img.id === 'maintenance-modal');

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px] text-center">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center w-full">Section Under Maintenance</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {modalImage && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg mb-4">
                <Image
                src={modalImage.imageUrl}
                alt="Under Maintenance"
                data-ai-hint={modalImage.imageHint}
                fill
                className="object-cover"
                />
            </div>
          )}
          <DialogDescription className="text-lg">
            This section is currently undergoing upgrades to serve you better.
            Please check back soon for exciting updates.
          </DialogDescription>
        </div>
        <DialogFooter className="sm:justify-center">
          <Button type="button" onClick={() => setOpen(false)}>
            Got it
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
