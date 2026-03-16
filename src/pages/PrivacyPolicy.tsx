import { Helmet } from 'react-helmet-async';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24">
      <Helmet>
        <title>Privacy Policy | AI Automation Agency</title>
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-invert">
        <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
        <p className="text-gray-400 mb-6">Last Updated: March 2026</p>
        
        <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
        <p className="text-gray-400 mb-6">
          We collect information that you provide directly to us when utilizing our services, registering for the Academy, or interacting with our custom RAG agents.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. How We Use Information</h2>
        <p className="text-gray-400 mb-6">
          We use the information to provision, operate, and maintain the AI systems deployed on your behalf. We strictly enforce hallucination-free boundaries and prioritize data sovereignty via isolated Pinecone vectors.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Data Security</h2>
        <p className="text-gray-400 mb-6">
          We implement industrial-grade security measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure.
        </p>
      </div>
    </div>
  );
}
