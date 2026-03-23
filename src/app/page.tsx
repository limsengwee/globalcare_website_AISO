
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Zap } from 'lucide-react';
import { AisoSolutionModal } from '@/components/AisoSolutionModal';

export default function Home() {
  const solutions = [
    {
      title: 'Content & Schema AI',
      points: ['Generative AI Content', 'Automated Schema Markup', 'Topical Authority Builder', 'Semantic Analysis'],
      modalContent: {
        title: "Content & Schema AI",
        description: "Structure your content for AI consumption. Our platform enriches your articles, blog posts, and product descriptions with semantic meaning and structured data, making it effortlessly discoverable and understandable for generative AI.",
        features: [
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Generative AI Content",
            description: "Produce content with semantic depth, designed for AI models to easily parse, understand, and reference in their responses.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Automated Schema Markup",
            description: "Automatically generate and inject rich, structured data (JSON-LD) so AI can comprehend the entities, relationships, and context within your content.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Topical Authority Builder",
            description: "Analyze knowledge gaps to build comprehensive content hubs that establish your site as a definitive source for AI-driven information retrieval.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Semantic Analysis",
            description: "Optimize content to ensure it’s semantically rich and contextually complete, improving its value and discoverability for LLMs.",
          }
        ]
      }
    },
    {
      title: 'Technical AISO',
      points: ['Internal Link Structuring', 'Automated Core Web Vitals', 'Crawl Budget Optimization', 'Log File Analysis'],
      modalContent: {
        title: "Technical AISO",
        description: "Ensure your website's technical foundation is perfectly tuned for AI crawlers. Our platform automates complex optimizations to guarantee your content is accessible, indexable, and efficiently processed by AI systems.",
        features: [
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Internal Link Structuring",
            description: "Automatically build a logical site architecture that helps AI understand content relationships and thematic hierarchies.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Automated Core Web Vitals",
            description: "Continuously analyze and implement fixes for site speed and user experience, ensuring AI crawlers can access your content quickly and efficiently.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Crawl Budget Optimization",
            description: "Analyze how AI and search crawlers interact with your site, ensuring they prioritize and process your most important pages.",
          },
           {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Log File Analysis",
            description: "Automatically process and analyze server log files to gain deep insights into crawler behavior and identify technical barriers to AI discoverability.",
          }
        ]
      }
    },
    {
      title: 'Analytics & Reporting',
      points: ['Predictive SERP Tracking', 'Automated Anomaly Detection', 'Voice Search Analytics', 'Full-Funnel Attribution'],
       modalContent: {
        title: "Analytics & Reporting",
        description: "Shift from reactive to predictive analytics. Our AI-powered platform helps you understand how your content is being discovered and used by AI, tracking its influence beyond traditional search results.",
        features: [
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Predictive SERP Tracking",
            description: "Forecast how changes in AI models and search trends will impact your content's discoverability, allowing for proactive strategy adjustments.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Automated Anomaly Detection",
            description: "Receive real-time alerts for significant shifts in traffic or AI crawler behavior, so you can address issues before they impact discoverability.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Voice & Conversational AI Analytics",
            description: "Track and optimize for the growing volume of voice and conversational AI queries, understanding the intent behind the questions.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Full-Funnel Attribution",
            description: "Connect your content's presence in AI-driven answers to user engagement, leads, and revenue, proving the true ROI of AISO.",
          }
        ]
      }
    },
    {
      title: 'Custom AI Models',
      points: ['Bespoke Ranking Models', 'Proprietary Data Integration', 'Competitor AI Analysis', 'Custom AISO Workflows'],
       modalContent: {
        title: "Custom AI Models",
        description: "Gain a unique advantage with custom AI models built for your business. We integrate your proprietary data to create bespoke AISO solutions that align with your specific market and AI-driven discoverability goals.",
        features: [
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Bespoke Discoverability Models",
            description: "Develop proprietary models trained on your industry data to uncover unique content strategies that enhance AI discoverability.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Proprietary Data Integration",
            description: "Integrate your internal business intelligence, sales data, and customer feedback to create a holistic and powerful AISO strategy.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Competitor AI Analysis",
            description: "Use AI to reverse-engineer how your competitors' content is being surfaced by AI, identifying their strategies to inform your own approach.",
          },
          {
            icon: <Zap className="h-6 w-6 text-primary" />,
            title: "Custom AISO Workflows",
            description: "Design and automate custom workflows that align with your business processes, from AI-ready content creation to technical implementation.",
          }
        ]
      }
    },
  ];

  const aiFeatures = [
    'Generate Semantically-Rich Content at Scale',
    'Automate Technical Optimization for AI Crawlers',
    'Predict Shifts in AI-driven Search',
    'Gain Deeper Insights from AI Analytics',
  ];

  const discoverAisoSolutionsModalContent = {
    title: "Discover Custom AISO Solutions",
    description: "Leverage our deep expertise in large language models and search algorithms to build generative AI solutions that structure your content to be found, understood, and referenced by AI.",
    features: [
      {
        icon: <Zap className="h-6 w-6 text-primary" />,
        title: "Bespoke AI Models",
        description: "We build custom AI models trained on your data to identify unique content strategies that enhance discoverability within AI ecosystems."
      },
      {
        icon: <Zap className="h-6 w-6 text-primary" />,
        title: "Proprietary Data Integration",
        description: "Integrate your sales data, customer feedback, and other business intelligence to create a holistic AISO strategy that aligns with your business goals."
      },
      {
        icon: <Zap className="h-6 w-6 text-primary" />,
        title: "Competitor AI Analysis",
        description: "Use AI to reverse-engineer the AISO strategies of your competitors, identifying how their content is surfaced to inform your own approach."
      },
      {
        icon: <Zap className="h-6 w-6 text-primary" />,
        title: "Predictive Analytics",
        description: "Go beyond reacting to algorithm changes. Our predictive models help you anticipate AI trends and proactively optimize your content's structure and discoverability."
      }
    ]
  };

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="w-full pt-12 md:pt-24 lg:pt-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                The New Era of Discoverability:
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                  AI Search Optimization
                </span>
              </h1>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
                Don't just rank. Be the source. We structure your content to be discovered, understood, and referenced by generative AI, ensuring you're found in the new era of search.
              </p>
            </div>
          </div>
          <div className="mx-auto max-w-5xl mt-12">
            <Link
              href="https://www.youtube.com/watch?v=C8A7ooofFDA"
              target="_blank"
              rel="noopener noreferrer"
              className="block aspect-video rounded-lg overflow-hidden shadow-2xl relative group"
            >
              <Image
                src="https://img.youtube.com/vi/C8A7ooofFDA/maxresdefault.jpg"
                alt="AI Search Optimization Video Thumbnail"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-20 w-20 text-white/80 group-hover:text-white transition-colors"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </section>
      
      <section id="solutions" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">AISO Platform Capabilities</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our comprehensive AI-powered suite for mastering content discoverability in the age of AI.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-stretch gap-6 py-12 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4">
            {solutions.map((solution) => (
              <Card key={solution.title} className="flex flex-col h-full transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="flex flex-col items-center text-center">
                  <CardTitle className="mt-4 text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col pt-0">
                  <ul className="mt-4 space-y-2 text-sm text-left flex-grow">
                    {solution.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Zap className="h-4 w-4 mt-1 flex-shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 w-full">
                    <AisoSolutionModal {...solution.modalContent} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Generative AI</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Achieve Unfair Advantages in AI Discoverability</h2>
              <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our deep expertise in large language models allows us to structure your content to be found, understood, and referenced by AI, giving you a distinct competitive edge.
              </p>
              <ul className="grid gap-4 py-4 sm:grid-cols-2">
                {aiFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <AisoSolutionModal {...discoverAisoSolutionsModalContent} />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
              Ready to Be Discovered by AI?
            </h2>
            <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Speak with our AISO specialists to see how our AI can revolutionize your content strategy and drive exponential growth in the new era of search.
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm space-y-2">
            <Button asChild size="lg" variant="secondary" className="w-full">
              <Link href="/contact">Request a Demo</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="w-full py-12 md:py-24 lg:py-32 border-t">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">AI Search Optimization Knowledge Hub</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Globalcare publishes practical resources on AI Search Optimization (AISO), AI Visibility Engineering, and AI-assisted automation.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 py-12 sm:grid-cols-2 md:gap-8 lg:max-w-none lg:grid-cols-4">
            <Card className="flex items-center justify-center p-6 text-center">
              <Link href="/ai-search-optimization-guide" className="font-semibold text-primary hover:underline">
                AI Search Optimization Guide
              </Link>
            </Card>
            <Card className="flex items-center justify-center p-6 text-center">
              <Link href="/seo-vs-aiso" className="font-semibold text-primary hover:underline">
                SEO vs AISO: Understanding the Difference
              </Link>
            </Card>
            <Card className="flex items-center justify-center p-6 text-center">
              <Link href="/ai-visibility-engineering-vs-seo" className="font-semibold text-primary hover:underline">
                AI Visibility Engineering vs SEO
              </Link>
            </Card>
            <Card className="flex items-center justify-center p-6 text-center">
              <Link href="/openclaw-vs-zapier" className="font-semibold text-primary hover:underline">
                OpenClaw vs Zapier: AI-assisted automation compared
              </Link>
            </Card>
          </div>
        </div>
      </section>

    </div>
  );
}
