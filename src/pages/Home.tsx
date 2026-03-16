import { ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>AI Automation Agency | Industrial-Grade AI Engineering</title>
        <meta name="description" content="Master the Agentic Era with our Professional AI Engineering curriculum or hire AI Automation Agency to deploy autonomous digital workforces for enterprise scale." />
      </Helmet>
      {/* Semiconductor Wafer Background Overlay */}
      <div className="fixed inset-0 z-[-1] opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)', 
                    backgroundSize: '32px 32px, 64px 64px, 64px 64px' }}>
      </div>

      {/* Split-Hero Gateway Section */}
      <section className="relative min-h-screen flex flex-col md:flex-row overflow-hidden pt-20">
        
        {/* Left Side: AI Automation Agency (Agency) */}
        <div className="flex-1 relative flex items-center justify-center p-8 md:p-16 border-b md:border-b-0 md:border-r border-white/10 group overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(0,255,255,0.1),transparent_50%)] group-hover:opacity-80 transition-opacity duration-500 z-0"></div>
          {/* Schematic background pattern */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.3)_0%,transparent_70%)] group-hover:opacity-40 transition-opacity duration-700 z-0"></div>
          
          <div className="relative z-10 max-w-lg w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0ea5e9]/20 text-[#0ea5e9] text-xs font-semibold mb-6 uppercase tracking-wider border border-[#0ea5e9]/30">
              For Enterprise: We Build Your Systems
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Industrial-Grade <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-white">
                AI Engineering.
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              We build, deploy, and manage autonomous voice agents and RAG systems for enterprise scale.
            </p>
            <Link to="/agency" className="inline-block w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                Hire the Agency <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            {/* Visual Schematic Element */}
            <div className="mt-12 glass p-4 rounded-xl border border-[#0ea5e9]/30 relative overflow-hidden group-hover:border-[#0ea5e9]/60 transition-colors duration-500 h-32 flex flex-col justify-center">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0ea5e9]/10 to-transparent"></div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#0ea5e9] font-mono">Agent Diagnostics</span>
                <span className="flex items-center gap-1 text-xs text-green-400 font-mono"><div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div> ACTIVE</span>
              </div>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mb-2">
                <div className="h-full bg-[#0ea5e9] w-[87%] rounded-full shadow-[0_0_10px_#0ea5e9]"></div>
              </div>
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>RAG LATENCY: 120ms</span>
                <span>UPTIME: 99.99%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: AI Automation Agency (Training) */}
        <div className="flex-1 relative flex items-center justify-center p-8 md:p-16 group overflow-hidden">
          <div className="absolute inset-0 bg-[#0ff]/5 group-hover:bg-[#0ff]/10 transition-colors duration-500 z-0"></div>
          {/* Code/Grid background pattern */}
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] group-hover:bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] transition-all duration-700 z-0"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] z-0"></div>
          
          <div className="relative z-10 max-w-lg w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0ff]/20 text-[#0ff] text-xs font-semibold mb-6 uppercase tracking-wider border border-[#0ff]/30">
              For Innovators: We Teach You the Blueprint
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Master the <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ff] to-[#b026ff]">
                Agentic Era.
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              Learn to build production-ready automations with our Professional AI Engineering curriculum.
            </p>
            <Link to="/courses" className="inline-block w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto border-2">
                Enter the Academy <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            {/* Visual Code Element */}
            <div className="mt-12 glass p-4 rounded-xl border border-[#0ff]/30 relative overflow-hidden group-hover:border-[#0ff]/60 transition-colors duration-500 h-32 flex flex-col justify-center">
               <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10"></div>
               <pre className="text-[10px] md:text-xs text-[#0ff] font-mono leading-relaxed relative z-0">
                 <code>{`import { Agent } from 'crewai';\n\nconst orchestrator = new Agent({\n  role: 'Master Node',\n  goal: 'Automate everything',\n  verbose: true\n});`}</code>
               </pre>
               <div className="absolute top-4 right-4 z-20 flex items-center justify-center p-1.5 rounded bg-[#b026ff]/30 border border-[#b026ff]/50 backdrop-blur-md">
                 <Star className="h-3 w-3 text-[#b026ff] mr-1" />
                 <span className="text-[9px] font-bold text-white uppercase tracking-wider">Fab-Level 9</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0ea5e9]/10 rounded-full blur-[100px] z-[-1]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for the <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#0ff]">Agentic Era</span></h2>
              <p className="text-gray-400 text-lg mb-8">
                Traditional coding bootcamps are obsolete. We teach you how to orchestrate AI models to write code, generate content, and solve problems autonomously.
              </p>
              <ul className="space-y-4">
                {['Project-based curriculum', 'Live mentorship from AI engineers', 'Lifetime access to templates & prompts'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#0ff]" />
                    <span className="text-gray-200">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-8 border-[#0ea5e9]/20 shadow-[0_0_50px_rgba(14,165,233,0.1)]">
              <pre className="text-sm text-[#0ff] overflow-x-auto">
                <code>{`// AI orchestration example
const agent = new Agent({
  role: 'Process Automator',
  tools: [CRM, Gmail, Slack],
  llm: GPT4o
});

await agent.execute(
  "Analyze incoming leads, " +
  "draft personalized emails, " +
  "and alert sales team."
);`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Founder */}
      

      {/* Success Stories Placeholder */}
      <section className="py-12 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#b026ff]/10 rounded-full blur-[100px] z-[-1]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Student <span className="text-[#0ff]">Success Stories</span></h2>
            <p className="text-gray-400 text-lg">Join 500+ professionals who transformed their careers.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="w-16 h-16 text-[#0ff]" />
              </div>
              <div className="flex items-center gap-1 mb-6 text-[#0ff]">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">
                "The AI Automation Agency completely changed how we run our agency. We replaced 40 hours of manual data entry with a single n8n workflow and an LLM."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0ff] to-[#b026ff] p-[2px]">
                  <img src="https://i.pravatar.cc/150?u=sarah" alt="Sarah Jenkins" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Sarah Jenkins</h4>
                  <p className="text-sm text-gray-500">VP of Operations</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 relative overflow-hidden group border-[#0ea5e9]/30">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="w-16 h-16 text-[#0ea5e9]" />
              </div>
              <div className="flex items-center gap-1 mb-6 text-[#0ea5e9]">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">
                "As a solo founder, I couldn't hire a full team. The Agentic Workflows module taught me to build a 5-agent crew that writes my content and answers support tickets natively."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#0ff] p-[2px]">
                  <img src="https://i.pravatar.cc/150?u=marcus" alt="Marcus Chen" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Marcus Chen</h4>
                  <p className="text-sm text-gray-500">Solopreneur</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="w-16 h-16 text-[#b026ff]" />
              </div>
              <div className="flex items-center gap-1 mb-6 text-[#b026ff]">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">
                "The Enterprise RAG curriculum is easily the most comprehensive I've seen. Our internal engineering team used the Pinecone techniques to deploy our corporate brain in 2 weeks."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#b026ff] to-[#0ea5e9] p-[2px]">
                  <img src="https://i.pravatar.cc/150?u=elena" alt="Elena Rodriguez" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Elena Rodriguez</h4>
                  <p className="text-sm text-gray-500">CTO, DataCorp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
