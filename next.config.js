/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      // Existing AISO authority pages that still intentionally map to legacy HTML
      {
        source: '/aiso',
        destination: '/seo/aiso.html',
      },

      // Service pages
      {
        source: '/clawflow/openclaw-automation',
        destination: '/clawflow/openclaw-automation.html',
      },
      {
        source: '/clawflow/workflow-automation',
        destination: '/clawflow/workflow-automation.html',
      },
      {
        source: '/clawflow/ai-agent-development',
        destination: '/clawflow/ai-agent-development.html',
      },
      {
        source: '/searchnova/seo-optimization-services',
        destination: '/searchnova/seo-optimization-services.html',
      },
      {
        source: '/searchnova/technical-seo-services',
        destination: '/searchnova/technical-seo-services.html',
      },
      {
        source: '/searchnova/seo-automation',
        destination: '/searchnova/seo-automation.html',
      },
      {
        source: '/citewave/ai-visibility-services',
        destination: '/citewave/ai-visibility-services.html',
      },
      {
        source: '/citewave/ai-search-optimization-services',
        destination: '/citewave/ai-search-optimization-services.html',
      },
      {
        source: '/citewave/ai-discoverability-consulting',
        destination: '/citewave/ai-discoverability-consulting.html',
      },
      {
        source: '/proof/ai-visibility-engine-experiment',
        destination: '/proof/ai-visibility-engine-experiment.html',
      },
      {
        source: '/proof/openclaw-automation-case-study',
        destination: '/proof/openclaw-automation-case-study.html',
      },

      // Comparison / guide pages
      {
        source: '/seo-vs-aiso',
        destination: '/comparisons/seo-vs-aiso.html',
      },
      {
        source: '/ai-visibility-engineering-vs-seo',
        destination: '/comparisons/ai-visibility-engineering-vs-seo.html',
      },
      {
        source: '/openclaw-vs-zapier',
        destination: '/comparisons/openclaw-vs-zapier.html',
      },
      {
        source: '/ai-search-optimization-guide',
        destination: '/hub/ai-search-optimization-guide.html',
      },
      {
        source: '/ai-discoverability',
        destination: '/citation/ai-discoverability.html',
      },
      {
        source: '/aiso-definition',
        destination: '/citation/aiso-definition.html',
      },
      {
        source: '/ai-visibility-engineering-explained',
        destination: '/citation/ai-visibility-engineering-explained.html',
      },
      {
        source: '/openclaw-vs-n8n',
        destination: '/comparisons/openclaw-vs-n8n.html',
      },
      {
        source: '/workflow-automation-vs-ai-agents',
        destination: '/comparisons/workflow-automation-vs-ai-agents.html',
      },
      {
        source: '/seo-vs-ai-search',
        destination: '/comparisons/seo-vs-ai-search.html',
      },
    ];
  },

  async redirects() {
    return [
      // Legacy /seo/*.html -> clean pillar URLs
      {
        source: '/seo/aiso.html',
        destination: '/aiso',
        permanent: true,
      },
      {
        source: '/seo/aiso-framework.html',
        destination: '/aiso-framework',
        permanent: true,
      },
      {
        source: '/seo/ai-visibility-engineering.html',
        destination: '/ai-visibility-engineering',
        permanent: true,
      },
      {
        source: '/seo/from-search-to-ai-discovery.html',
        destination: '/from-search-to-ai-discovery',
        permanent: true,
      },
      {
        source: '/seo/seo-is-not-enough.html',
        destination: '/seo-is-not-enough',
        permanent: true,
      },
      {
        source: '/seo/the-ai-visibility-thesis.html',
        destination: '/the-ai-visibility-thesis',
        permanent: true,
      },
      {
        source: '/seo/what-is-ai-search-optimization.html',
        destination: '/what-is-ai-search-optimization',
        permanent: true,
      },

      // Root-level legacy html -> clean pillar URLs
      {
        source: '/the-ai-visibility-thesis.html',
        destination: '/the-ai-visibility-thesis',
        permanent: true,
      },
      {
        source: '/from-search-to-ai-discovery.html',
        destination: '/from-search-to-ai-discovery',
        permanent: true,
      },

      // Proof short URLs -> canonical /proof/... URLs
      {
        source: '/ai-mention-lift-experiment',
        destination: '/proof/ai-mention-lift-experiment',
        permanent: true,
      },
      {
        source: '/aiso-framework-in-practice',
        destination: '/proof/aiso-framework-in-practice',
        permanent: true,
      },
      {
        source: '/how-globalcare-built-an-ai-visible-entity-system',
        destination: '/proof/how-globalcare-built-an-ai-visible-entity-system',
        permanent: true,
      },

      // Existing service html -> clean URLs
      {
        source: '/clawflow/openclaw-automation.html',
        destination: '/clawflow/openclaw-automation',
        permanent: true,
      },
      {
        source: '/searchnova/seo-optimization-services.html',
        destination: '/searchnova/seo-optimization-services',
        permanent: true,
      },
      {
        source: '/citewave/ai-visibility-services.html',
        destination: '/citewave/ai-visibility-services',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;