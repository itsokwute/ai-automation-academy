import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronDown, Mail } from 'lucide-react';
import { Button } from '../components/Button';

import { faqs } from '../data/faqData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-24 min-h-screen relative">
      <Helmet>
        <title>Frequently Asked Questions | AI Automation Agency</title>
        <meta name="description" content="Get answers about our curriculum, agency services, and how you can master AI automation." />
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked <span className="text-[#0ff]">Questions</span></h1>
          <p className="text-xl text-gray-400">Everything you need to know about transforming your career with AI.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`glass-card overflow-hidden transition-all duration-300 ${openIndex === idx ? 'border-[#0ff]/50' : 'border-white/5 hover:border-white/20'}`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none cursor-pointer"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className={`font-semibold text-lg transition-colors ${openIndex === idx ? 'text-white' : 'text-gray-300'}`}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-[#0ff]' : 'text-gray-500'}`} 
                />
              </button>
              
              <div 
                className={`px-6 pb-5 text-gray-400 leading-relaxed transition-all duration-300 ${openIndex === idx ? 'block animate-in slide-in-from-top-2' : 'hidden'}`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center flex flex-col items-center">
          <p className="text-gray-400 mb-6">Still have questions?</p>
          <a href="mailto:support@aiautomation.academy">
            <Button variant="neon" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Contact Us
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
