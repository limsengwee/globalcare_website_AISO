
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { Link as LinkIcon, Database, User, BrainCircuit, CloudDownload, Package, Briefcase, Zap, Cpu, Share2, Server, Cloud, Archive, DatabaseZap, LayoutGrid, Bot, Star, Cog, BarChart, Code, Sparkles, Percent, Lightbulb } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { SolutionModal } from '@/components/SolutionModal';

const interfaceSolutionContent = {
  title: "System Interface Solutions",
  image: "/System-Interface-Example.jpg",
  imageHint: "abstract network",
  description: "Our solutions act as the central nervous system for your enterprise, enabling seamless data flow between legacy systems, modern applications, and cloud services. We eliminate data silos and unlock new efficiencies.",
  features: [
    {
      icon: <Cpu className="h-6 w-6 text-primary" />,
      title: "Proprietary Connectors",
      description: "Custom-built adaptors for specialized or legacy systems, ensuring no part of your business is left behind.",
    },
    {
      icon: <Share2 className="h-6 w-6 text-primary" />,
      title: "Robust Web APIs",
      description: "Develop and manage secure, scalable APIs that expose core business functions for new applications and partnerships.",
    },
    {
      icon: <Server className="h-6 w-6 text-primary" />,
      title: "Legacy System Integration",
      description: "Modernize and extend the life of your critical legacy platforms by connecting them to your digital ecosystem.",
    }
  ]
};

const dataStorageSolutionContent = {
  title: "Data & Storage Solutions",
  image: "/data-storage-and-solutions.jpg",
  imageHint: "data cloud storage",
  description: "We engineer scalable and secure data infrastructures for both on-premise and cloud-native environments, including hybrid models. Our solutions ensure your data is not just stored, but is also accessible, compliant, and ready to power your AI and analytics initiatives.",
  features: [
    {
      icon: <DatabaseZap className="h-6 w-6 text-primary" />,
      title: "Enterprise Data Platforms",
      description: "Design and deployment of robust data lakes and warehouses that serve as a single source of truth for your organization."
    },
    {
      icon: <Archive className="h-6 w-6 text-primary" />,
      title: "VNA & Object Storage",
      description: "Vendor-Neutral Archives (VNA) and object storage solutions for cost-effective, long-term retention and easy retrieval of unstructured data."
    },
    {
      icon: <Cloud className="h-6 w-6 text-primary" />,
      title: "Cloud Migration & Strategy",
      description: "Expert guidance and execution for migrating your on-premise data infrastructure to the cloud, optimizing for cost, performance, and security."
    }
  ]
};

const customerEngagementSolutionContent = {
  title: "Customer Engagement Solutions",
  image: "/customer-engagement.jpg",
  imageHint: "customer portal",
  description: "We build sophisticated digital platforms that transform how you interact with your customers. From self-service portals to AI-powered support, our solutions create intuitive, efficient, and valuable user experiences.",
  features: [
    {
      icon: <LayoutGrid className="h-6 w-6 text-primary" />,
      title: "Custom Client Portals",
      description: "Secure, intuitive, and feature-rich web portals for customers to manage their accounts, access services, and interact with your business."
    },
    {
      icon: <Bot className="h-6 w-6 text-primary" />,
      title: "Service & Support Automation",
      description: "Implement AI chatbots and automated workflows to provide instant support, answer common questions, and resolve issues 24/7."
    },
    {
      icon: <Star className="h-6 w-6 text-primary" />,
      title: "Personalized Digital Experiences",
      description: "Leverage user data and AI to deliver personalized content, recommendations, and services that increase engagement and loyalty."
    }
  ]
};

const customAISolutionContent = {
  title: "Custom AI Solutions",
  image: "/Custom-AI-Solutions.jpg",
  imageHint: "abstract AI brain",
  description: "We architect and build bespoke AI solutions that integrate seamlessly into your existing workflows, unlocking data-driven insights and automating complex processes to give you a competitive edge.",
  features: [
    {
      icon: <Bot className="h-6 w-6 text-primary" />,
      title: "AI Agent Development",
      description: "Design and deployment of intelligent agents to automate tasks, interact with customers, and streamline business operations."
    },
    {
      icon: <Cog className="h-6 w-6 text-primary" />,
      title: "Workflow Automation",
      description: "Leverage AI to optimize and automate your existing business workflows, reducing manual effort and increasing efficiency."
    },
    {
      icon: <BarChart className="h-6 w-6 text-primary" />,
      title: "Data-driven Insights",
      description: "Utilize machine learning models to analyze your data, uncover hidden patterns, and provide predictive insights for better decision-making."
    },
    {
      icon: <Code className="h-6 w-6 text-primary" />,
      title: "Bespoke Builds",
      description: "Tailor-made AI solutions designed to solve your unique business challenges, from custom model training to specialized data processing pipelines."
    }
  ]
};


const coreSolutions = [
  {
    id: 'system-interface',
    icon: <LinkIcon className="h-8 w-8" />,
    title: 'System Interface Solutions',
    description: 'Proprietary connectors, web APIs, and legacy system integration for seamless data flow.',
    modalContent: interfaceSolutionContent
  },
  {
    id: 'data-storage',
    icon: <Database className="h-8 w-8" />,
    title: 'Data & Storage Solutions',
    description: 'Scalable storage, secure data management, and cloud-ready architecture.',
    modalContent: dataStorageSolutionContent
  },
  {
    id: 'customer-engagement',
    icon: <User className="h-8 w-8" />,
    title: 'Customer Engagement',
    description: 'Portals, service automation, personalized content, and mobile applications.',
    modalContent: customerEngagementSolutionContent
  },
  {
    id: 'custom-ai',
    icon: <BrainCircuit className="h-8 w-8" />,
    title: 'Custom AI Solutions',
    description: 'AI Agent Development, AI integration, data processing, workflow optimization, and bespoke builds.',
    modalContent: customAISolutionContent
  },
];

const packagedSolutions = [
    {
        icon: <Package className="h-8 w-8 text-primary" />,
        title: "Nexus Integration Hub",
        description: "An enterprise-grade middleware platform that connects disparate systems, applications, and data sources with a library of pre-built connectors and a powerful workflow engine."
    },
    {
        icon: <Zap className="h-8 w-8 text-primary" />,
        title: "Insight AI Analytics",
        description: "A turn-key business intelligence and predictive analytics solution. Ingests data from multiple sources to deliver actionable insights and forecasts via intuitive dashboards."
    }
]

const professionalServices = [
    {
        icon: <Briefcase className="h-8 w-8 text-primary" />,
        title: "Digital Transformation Consulting",
        description: "Strategic advisory services to help you plan and execute your technology roadmap, from cloud adoption to enterprise-wide AI integration."
    },
    {
        icon: <User className="h-8 w-8 text-primary" />,
        title: "Managed Services & Support",
        description: "Ongoing operational management, proactive monitoring, and 24/7 support for your critical systems, ensuring reliability and performance."
    }
]

export default function ProductsPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'products-hero-background');

  return (
    <div>
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="max-w-3xl space-y-4 text-center md:text-left">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Products & Solutions
              </h1>
              <p className="text-primary-foreground/80 md:text-xl">
                Interoperability, enterprise data, and AI-driven discoverability—built for business.
              </p>
            </div>
            <Button asChild size="lg" variant="secondary">
                <Link href="/downloads">
                    <CloudDownload className="mr-2 h-5 w-5" />
                    Download Center
                </Link>
            </Button>
          </div>
        </div>
         {heroImage && (
          <Image
            alt="Products background"
            src={heroImage.imageUrl}
            data-ai-hint={heroImage.imageHint}
            fill
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
          />
        )}
      </section>

      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">AI Search Optimization (AISO) Services</h2>
              <p className="text-muted-foreground text-lg">
                Go beyond traditional SEO. Our AISO services use cutting-edge generative AI to make your content discoverable and understandable by large language models, building the topical authority required in the new era of AI-driven search.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <span>Generate semantically-rich content that AI can parse and reference.</span>
                </li>
                <li className="flex items-center gap-3">
                  <Cog className="h-5 w-5 text-accent" />
                  <span>Automate complex technical optimization for AI crawlers.</span>
                </li>
                <li className="flex items-center gap-3">
                  <BarChart className="h-5 w-5 text-accent" />
                  <span>Gain predictive insights into how AI will impact content discoverability.</span>
                </li>
              </ul>
            </div>
            <Card className="bg-secondary shadow-lg">
              <CardHeader className="text-center">
                <Lightbulb className="h-10 w-10 mx-auto text-primary" />
                <CardTitle className="text-2xl mt-2">Limited-Time AISO Proof-of-Concept</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">
                  Not sure where to start? Let us demonstrate the power of AISO with a targeted Proof-of-Concept. We'll identify a high-impact area and showcase measurable results in AI discoverability.
                </p>
                <div className="flex items-center justify-center gap-2 text-3xl font-bold text-primary">
                    <Percent className="h-8 w-8" />
                    <p>Special Introductory Discount</p>
                </div>
                <Button asChild size="lg" className="w-full">
                  <Link href="/contact">Claim Your PoC Trial</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Core Capabilities</h2>
                <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">Our foundational strengths, tailored to meet your unique enterprise challenges.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {coreSolutions.map((solution) => (
                    <ProductCard 
                        key={solution.id}
                        icon={solution.icon}
                        title={solution.title}
                        description={solution.description}
                        modalContent={solution.modalContent}
                    />
                ))}
            </div>
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Packaged Solutions</h2>
                <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">Accelerate your time-to-value with our ready-to-deploy, enterprise-grade software products.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
                {packagedSolutions.map(solution => (
                    <Card key={solution.title}>
                        <CardHeader className="flex flex-row items-center gap-4">
                           {solution.icon}
                           <CardTitle>{solution.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{solution.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      <section className="py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Professional Services</h2>
                <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">Expert partnership to guide, build, and support your most critical technology initiatives.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
                {professionalServices.map(service => (
                     <Card key={service.title}>
                        <CardHeader className="flex flex-row items-center gap-4">
                           {service.icon}
                           <CardTitle>{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{service.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-4">Ready to learn more?</h2>
            <p className="max-w-xl mx-auto text-muted-foreground mb-8">Visit our download center for brochures and technical specifications, or contact our team to discuss your project.</p>
            <div className="flex justify-center gap-4">
                <Button asChild size="lg">
                    <Link href="/downloads">
                        <CloudDownload className="mr-2 h-5 w-5" />
                        Go to Download Center
                    </Link>
                </Button>
                 <Button asChild size="lg" variant="outline">
                    <Link href="/contact">
                       Contact Sales
                    </Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
