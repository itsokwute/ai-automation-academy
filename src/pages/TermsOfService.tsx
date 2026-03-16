import { Helmet } from 'react-helmet-async';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24">
      <Helmet>
        <title>Terms of Service | AI Automation Agency</title>
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-invert">
        <h1 className="text-4xl font-bold text-white mb-8">Terms of Service</h1>
        <p className="text-gray-400 mb-6">Last Updated: March 2026</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Acceptance of Terms</h2>
        <p className="text-gray-400 mb-6">
          By accessing the AI Automation Agency platform, Academy, or requesting Agency services, you agree to comply with and be bound by these Terms.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Service Usage & APIs</h2>
        <p className="text-gray-400 mb-6">
          You are responsible for safely managing your allocated API keys and maintaining system uptime limits as defined by your pricing tier limit within the Agentic OS Dashboard.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Prohibited Conduct</h2>
        <p className="text-gray-400 mb-6">
          You agree not to deploy autonomous agents engineered through our training platform for malicious intent, unauthorized scraping, or circumventing rate limits from third-party APIs.
        </p>
      </div>
    </div>
  );
}
