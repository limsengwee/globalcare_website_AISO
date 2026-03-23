
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ContactForm } from './contact-form';
import { Mail, MapPin } from 'lucide-react';

export default function ContactPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'contact-hero-background');

  return (
    <div>
      <section className="relative w-full py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Contact Us
          </h1>
          <p className="mx-auto max-w-[700px] text-primary-foreground/80 md:text-xl mt-4">
            How can we help? Our team is ready to answer your questions.
          </p>
        </div>
        {heroImage && (
          <Image
            alt="Contact us background"
            src={heroImage.imageUrl}
            data-ai-hint={heroImage.imageHint}
            fill
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
          />
        )}
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Send us a message</h2>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>
              <ContactForm />
            </div>
            <div className="space-y-8 rounded-lg bg-secondary p-8">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Contact Details</h2>
                <p className="text-muted-foreground">
                  For urgent support, please use our dedicated{' '}
                  <Link href="/support" className="text-primary underline">
                    Service & Support page
                  </Link>.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-muted-foreground">ask_sales@outlook.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p className="text-muted-foreground">111 North Bridge Road, #27-01 Peninsular Plaza, Singapore (179098)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
