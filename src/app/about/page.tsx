
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { UserCog, Rocket, Eye, Sparkles, BrainCircuit, ShieldHalf } from 'lucide-react';

const values = [
  {
    icon: <Sparkles className="h-10 w-10 text-primary" />,
    title: 'Pioneering',
    description: 'We are at the forefront of the new AI-driven era of discoverability, creating the standards and technologies that will define the future of search.',
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Innovative',
    description: 'We challenge conventional thinking and build forward-thinking solutions that deliver a distinct and sustainable competitive advantage.',
  },
  {
    icon: <UserCog className="h-10 w-10 text-primary" />,
    title: 'Expertise',
    description: 'Our deep roots in complex enterprise IT give us the unique ability to build robust, scalable, and secure AI solutions that work in the real world.',
  },
  {
    icon: <ShieldHalf className="h-10 w-10 text-primary" />,
    title: 'Integrity',
    description: 'We build trust through transparency, reliability, and an unwavering commitment to our clients\' success and long-term value.',
  },
];

export default function AboutPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'about-hero-background');

  return (
    <div>
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <div className="space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              About Globalcare
            </h1>
            <p className="mx-auto max-w-[700px] text-primary-foreground/80 md:text-xl">
              Innovate to Build a Better World
            </p>
          </div>
        </div>
        {heroImage && (
          <Image
            alt="About us background"
            src={heroImage.imageUrl}
            data-ai-hint={heroImage.imageHint}
            fill
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
          />
        )}
      </section>

      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">From Integration to Innovation</h2>
              <p className="text-muted-foreground">
                Globalcare began with a mission to solve complex <strong>enterprise IT</strong> challenges. Our foundation was built on designing secure, interoperable systems that bridge the gap between legacy platforms and modern workflows. We became experts in making information flow seamlessly and securely across the digital landscape.
              </p>
              <p className="text-muted-foreground">
                As the world shifted, we saw a new frontier emerging. The rise of generative AI created a monumental challenge: how can businesses ensure their knowledge is discoverable by AI? We realized that the future wasn't just about connecting systems—it was about structuring content to be understood by intelligent machines. This led to the birth of our pioneering concept: <strong>AI Search Optimization (AISO)</strong>.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Our Mission</CardTitle>
                        <Rocket className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                          To empower organizations to thrive in the age of AI by making their content discoverable, understandable, and indispensable to intelligent systems.
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Our Vision</CardTitle>
                        <Eye className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                         <p className="text-sm text-muted-foreground">
                           An ecosystem where AI can access and reference the world's knowledge with clarity and context, enabling a new wave of innovation for all.
                        </p>
                    </CardContent>
                </Card>
            </div>
          </div>
        </div>
      </section>
      
      <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Our Core Values</h2>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col items-center text-center space-y-3">
                {value.icon}
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground">
            <div className="p-6 md:p-12 flex flex-col items-center justify-between gap-6 md:flex-row text-center md:text-left">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter font-headline">Ready to Innovate?</h2>
                <p className="text-primary-foreground/80">
                  Let's discuss how we can build a better future together through technology.
                </p>
              </div>
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
