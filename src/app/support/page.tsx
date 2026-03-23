
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { IssueForm } from './issue-form';
import { Clock, Users, ShieldCheck, BookOpen, Download, Headset, GraduationCap } from 'lucide-react';
import { SupportCard } from '@/components/SupportCard';

const supportOptions = [
    {
        icon: <BookOpen className="h-8 w-8" />,
        title: "Knowledge Base",
        description: "Guides for system integration, workflows, and common tasks.",
        buttonText: "Browse Articles",
        href: "/support/knowledge-base"
    },
    {
        icon: <Download className="h-8 w-8" />,
        title: "Downloads",
        description: "Client tools, software installers, and latest release notes.",
        buttonText: "View Downloads",
        href: "/downloads"
    },
    {
        icon: <Headset className="h-8 w-8" />,
        title: "Remote Support",
        description: "Get a session code and we’ll connect securely to assist.",
        buttonText: "Start Session"
    },
    {
        icon: <GraduationCap className="h-8 w-8" />,
        title: "Training",
        description: "Quick refreshers and onboarding for your team.",
        buttonText: "See Modules",
        href: "/support/training"
    }
]

export default function SupportPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'support-hero-background');

  return (
    <div>
      <section className="relative w-full py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Service & Support
          </h1>
          <p className="mx-auto max-w-[700px] text-primary-foreground/80 md:text-xl mt-4">
            Resources and assistance to keep your operations running smoothly.
          </p>
        </div>
        {heroImage && (
          <Image
            alt="Support background"
            src={heroImage.imageUrl}
            data-ai-hint={heroImage.imageHint}
            fill
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
          />
        )}
      </section>

       <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-16">
                {supportOptions.map((option) => (
                    <SupportCard 
                        key={option.title}
                        icon={option.icon}
                        title={option.title}
                        description={option.description}
                        buttonText={option.buttonText}
                        href={option.href}
                    />
                ))}
            </div>
        </div>
      </section>

      <section className="w-full pb-12 md:pb-24 lg:pb-32 pt-12 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Report an Issue</h2>
                <p className="text-muted-foreground">
                    Tell us what went wrong by filling out the form below. Your report is sent directly to our support team and an issue ticket will be created automatically.
                </p>
                <IssueForm />
            </div>
            <div className="rounded-lg bg-background p-8 space-y-6">
                 <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">How We Respond</h2>
                 <p className="text-muted-foreground">
                    Our commitment is to resolve your issues promptly and efficiently.
                 </p>
                 <ul className="space-y-4">
                    <li className="flex items-start gap-4">
                        <Clock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">Critical Issues</h3>
                            <p className="text-muted-foreground text-sm">Immediate triage by an on-call engineer, 24/7.</p>
                        </div>
                    </li>
                     <li className="flex items-start gap-4">
                        <Users className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">Standard Cases</h3>
                            <p className="text-muted-foreground text-sm">First response within one business day from our dedicated support specialists.</p>
                        </div>
                    </li>
                     <li className="flex items-start gap-4">
                        <ShieldCheck className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">Secure Assistance</h3>
                            <p className="text-muted-foreground text-sm">We may invite you to a secure remote session for faster, hands-on resolution.</p>
                        </div>
                    </li>
                 </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
