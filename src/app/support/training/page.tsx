
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GraduationCap, CheckCircle, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const learningPathways = [
  {
    title: 'System Integration & Interoperability',
    description: 'Master the art of connecting disparate systems with our Nexus Integration Hub and learn healthcare-specific standards.',
    modules: [
      'Introduction to Enterprise Integration',
      'Nexus Integration Hub: Core Concepts',
      'Advanced Workflow & Connector Design',
      'Healthcare Interoperability: HL7 Fundamentals',
      'Medical Imaging Integration: Understanding DICOM',
    ]
  },
  {
    title: 'AI & Data Analytics',
    description: 'Unlock the power of your data. Learn to use our Insight AI platform and understand the fundamentals of building custom AI solutions.',
    modules: [
      'Insight AI Analytics: End-User Training',
      'Foundations of Machine Learning for Business',
      'Building Custom AI Agents & Workflows',
      'Data Governance & Strategy for AI',
      'Predictive Analytics in Practice',
    ]
  },
  {
    title: 'Platform Administration & Support',
    description: 'For IT professionals responsible for managing, maintaining, and supporting Globalcare solutions within their organization.',
    modules: [
      'Administering Globalcare Platforms',
      'Security & Compliance Best Practices',
      'System Monitoring & Performance Tuning',
      'Troubleshooting & Tier 1 Support Certification',
      'Backup, Recovery, and Disaster Planning',
    ]
  }
];

export default function TrainingPage() {
  return (
    <div>
      <section className="relative w-full py-20 md:py-32 bg-secondary">
        <div className="container px-4 md:px-6 text-center">
          <div className="flex flex-col items-center">
             <GraduationCap className="w-16 h-16 text-primary mb-4" />
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Training & Certification
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
              Empower your teams with the knowledge to maximize their use of Globalcare technology.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Learning Pathways</h2>
            <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
              Follow our curated learning pathways to build expertise from fundamentals to advanced topics, tailored to your role.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
            {learningPathways.map((pathway) => (
              <Card key={pathway.title} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-xl">{pathway.title}</CardTitle>
                  <CardDescription>{pathway.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <ul className="space-y-3 text-sm flex-grow mb-6">
                    {pathway.modules.map((module) => (
                      <li key={module} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{module}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full mt-auto">
                    Enroll in Pathway
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">Looking for something else?</p>
            <Button asChild>
              <Link href="/support">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Support
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
