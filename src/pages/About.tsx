import { Helmet } from 'react-helmet-async';
import { ArrowRight, Cpu, Bot, ShieldCheck, Mail } from 'lucide-react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-[#050505] pt-12 pb-24">
      <Helmet>
        <title>About Us | AI Automation Agency</title>
        <meta name="description" content="Learn about the AI Automation Agency, our mission, and the founder behind the industrial-grade AI engineering." />
      </Helmet>

      {/* Hero Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-[#0ff]/5 rounded-full blur-[120px] z-0"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0ff]/10 border border-[#0ff]/30 text-[#0ff] text-xs font-bold mb-8 uppercase tracking-widest">
            <Cpu className="w-4 h-4" /> About the Agency
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            Engineering the <span className="text-[#0ff]">Autonomous</span> Future
          </h1>
          <div className="text-xl text-gray-400 leading-relaxed mb-10 max-w-3xl mx-auto space-y-6">
            <p>
              By leveraging cutting-edge Large Language Models and custom orchestration frameworks, we eliminate the friction in your sales, support, and internal operations. We specialize in deploying highly capable, 24/7 autonomous agents that seamlessly integrate into your existing CRM and data pipelines—allowing your business to scale aggressively without linearly scaling headcount or compromising on quality.
            </p>
            <p>
              We are more than just an agency. We are an industrial-grade intelligence forge, dedicated to building precision-engineered digital workforces that redefine operational capacity.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="founder" className="scroll-mt-24 py-16 bg-[#020202] relative overflow-hidden border-t border-white/5 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <div className="relative group">
              <div className="absolute inset-0 bg-[#0ff]/20 blur-3xl rounded-full scale-90 group-hover:scale-100 transition-transform duration-700"></div>
              <div className="aspect-[4/5] relative rounded-2xl overflow-hidden border border-white/10 glass">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10"></div>
                <img 
                  src="/joseph_ikogho.jpg"
                  alt="Joseph Ikogho - Founder of AI Automation Agency" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <div className="inline-block px-3 py-1 bg-[#0ff]/20 border border-[#0ff]/30 text-[#0ff] text-xs font-mono font-bold rounded mb-2 backdrop-blur-md">
                    LEAD ENGINEER
                  </div>
                  <h3 className="text-2xl font-bold text-white">Joseph Ikogho</h3>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                The Architect <br />
                <span className="text-[#0ff]">Behind the Systems</span>
              </h2>
              
              <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
                <p>
                  "Whether we are building your systems or teaching you how to build them, the standard remains identical."
                </p>
                <p>
                  Before founding the AI Automation Agency, Joseph spent a decade orchestrating high-yield, zero-downtime infrastructure for global logistics networks. Witnessing the massive inefficiencies in standard B2B operations, he pivoted to bridging the gap between raw LLM capabilities and practical, revenue-generating enterprise deployment.
                </p>
                <p>
                  Today, the AI Automation Agency exists to serve two core purposes:
                </p>
                <ul className="space-y-4 pt-4">
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-6 h-6 text-[#0ff] shrink-0 mt-1" />
                    <span><strong>Agency Services:</strong> Deploying relentless, hallucination-free autonomous agents that handle sales, support, and data orchestration.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Bot className="h-6 h-6 text-[#0ff] shrink-0 mt-1" />
                    <span><strong>Academy Training:</strong> Empowering the next generation of operators to architect and wield these very same systems.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-12 flex flex-col sm:flex-row gap-4">
                 <Link to="/agency">
                   <Button variant="neon" className="w-full sm:w-auto">Hire the Agency <ArrowRight className="ml-2 h-4 w-4" /></Button>
                 </Link>
                 <Link to="/courses">
                   <Button variant="outline" className="w-full sm:w-auto">Join the Academy</Button>
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Value Prop */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
         <h2 className="text-3xl font-bold mb-6 text-white">Our Core Philosophy</h2>
         <p className="text-lg text-gray-400 leading-relaxed mb-8">
           We don't sell software; we sell operational capacity. The AI Automation Agency believes that human intelligence is too valuable to be wasted on repetitive execution. By offloading these tasks to engineered AI agents, we return the most valuable asset back to founders and teams: Time.
         </p>
         <Link to="/contact">
           <Button variant="glass" className="border-[#0ff]/50 text-[#0ff] hover:bg-[#0ff]/10 hover:border-[#0ff]">
            <Mail className="h-4 w-4 mr-2" /> Contact Us
           </Button>
         </Link>
      </section>

    </div>
  );
}
