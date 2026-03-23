
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ChevronLeft, LifeBuoy, Download } from 'lucide-react';

const knowledgeBaseCategories = [
  {
    category: 'System Interface Solutions',
    articles: [
      {
        id: 'getting-started-with-nexus',
        title: 'Getting Started with Nexus Integration Hub',
        content: 'This guide provides a step-by-step walkthrough for setting up the Nexus Integration Hub, configuring your first connectors, and creating a basic data synchronization workflow. It covers initial login, dashboard navigation, and security best practices.'
      },
      {
        id: 'api-development-best-practices',
        title: 'API Development Best Practices',
        content: 'Learn how to design, develop, and manage robust, scalable, and secure web APIs using our platform. This article covers versioning, authentication patterns (OAuth 2.0, API Keys), error handling, and documentation standards.'
      },
      {
        id: 'connecting-to-legacy-systems',
        title: 'Connecting to Legacy Systems (e.g., AS/400, Mainframes)',
        content: 'Discover how to use our proprietary connectors to bridge the gap between modern applications and your critical legacy infrastructure. This guide details configuration for common protocols and data mapping techniques.'
      }
    ]
  },
  {
    category: 'Data & Storage Solutions',
    articles: [
      {
        id: 'architecting-enterprise-data-lake',
        title: 'Architecting Your Enterprise Data Lake',
        content: 'A best-practice guide to designing and implementing an enterprise data lake. Topics include data ingestion strategies, storage tiering (hot, warm, cold), metadata management, and setting up a data governance framework.'
      },
      {
        id: 'understanding-vna',
        title: 'Understanding Vendor-Neutral Archives (VNA)',
        content: 'This article explains the concept of a VNA, its benefits for long-term data retention (especially in healthcare and finance), and how to migrate from proprietary archives to our VNA solution.'
      },
      {
        id: 'cloud-migration-checklist-for-on-premise-databases',
        title: 'Cloud Migration Checklist for On-Premise Databases',
        content: 'A comprehensive checklist for planning and executing a successful migration of your on-premise databases to the cloud. Covers pre-migration assessment, choosing the right cloud database service, data transfer methods, and post-migration validation.'
      }
    ]
  },
  {
    category: 'Customer Engagement Solutions',
    articles: [
      {
        id: 'customizing-your-client-portal',
        title: 'Customizing Your Client Portal',
        content: 'Learn how to customize the look and feel of your client portal, configure user roles and permissions, and add custom widgets to the dashboard to create a branded and intuitive experience for your customers.'
      },
      {
        id: 'implementing-ai-chatbot',
        title: 'Implementing the AI Support Chatbot',
        content: 'This guide walks you through the process of embedding and training the AI support chatbot on your website or portal. Learn how to feed it custom knowledge, define automated responses, and configure ticket escalation rules.'
      },
      {
        id: 'leveraging-analytics-for-personalization',
        title: 'Leveraging Analytics for Personalized Content',
        content: 'Discover how to use the built-in analytics suite to track user behavior, segment your audience, and automatically deliver personalized content and recommendations to increase engagement and satisfaction.'
      }
    ]
  },
  {
    category: 'Custom AI Solutions',
    articles: [
      {
        id: 'introduction-to-ai-agent-development',
        title: 'Introduction to AI Agent Development',
        content: 'A primer on building custom AI agents with our platform. This article covers the agent lifecycle, defining goals and tools for your agent, and testing its performance in a sandboxed environment.'
      },
      {
        id: 'automating-workflows-with-ai',
        title: 'Automating Workflows with AI',
        content: 'Learn how to identify and automate complex business processes using our AI workflow engine. This guide includes examples such as invoice processing, customer data verification, and automated reporting.'
      },
      {
        id: 'training-a-custom-machine-learning-model',
        title: 'Training a Custom Machine Learning Model',
        content: 'This technical guide provides instructions on preparing your dataset, selecting a model architecture, and training a bespoke machine learning model for your specific business needs using our integrated ML workbench.'
      }
    ]
  }
];

export default function KnowledgeBasePage() {
  return (
    <div>
      <section className="relative w-full py-20 md:py-32 bg-secondary">
        <div className="container px-4 md:px-6 text-center">
          <div className="flex flex-col items-center">
             <LifeBuoy className="w-16 h-16 text-primary mb-4" />
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Knowledge Base
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
              Find guides, tutorials, and best practices for Globalcare products and solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {knowledgeBaseCategories.map((category) => (
              <div key={category.category} className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">{category.category}</h2>
                {category.articles.map((article) => (
                  <AccordionItem key={article.id} value={article.id}>
                    <AccordionTrigger className="text-lg text-left hover:no-underline">
                      {article.title}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground space-y-4">
                      <p>{article.content}</p>
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/knowledge-base/${article.id}.pdf`} download={`${article.id}.pdf`}>
                          <Download className="mr-2 h-4 w-4" />
                          Download as PDF
                        </Link>
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </div>
            ))}
          </Accordion>
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">Can't find what you're looking for?</p>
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
