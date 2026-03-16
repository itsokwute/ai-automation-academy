import { ArrowRight, Bot, Database, Workflow, Activity, Phone, Server, ShieldCheck, Zap, GitBranch, Terminal, CheckCircle2, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Button } from '../components/Button';
import LeadFormModal from '../components/LeadFormModal';

export default function Agency() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen pt-20 bg-[#050505]">
      <Helmet>
        <title>Agency Services | AI Automation Agency</title>
        <meta name="description" content="Enterprise-Grade AI Engineering. We deploy autonomous digital workforces, custom RAG, and agentic workflows scaled for impact." />
      </Helmet>
      {/* Background Pattern */}
      <div className="fixed inset-0 z-[-1] opacity-[0.03] pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,113,197,1)_1px,transparent_0)] bg-[size:48px_48px]"></div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#0ff]/10 rounded-full blur-[120px] z-[-1]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0ff]/10 border border-[#0ff]/30 text-[#0ff] text-xs font-bold mb-8 uppercase tracking-widest">
              <Activity className="h-3 w-3" /> AI Automation Agency Services
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
              Enterprise-Grade <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ff] to-[#0ff]">
                AI Engineering.
              </span>
            </h1>
            <p className="mt-4 text-xl text-gray-400 mb-12 leading-relaxed">
              We deploy autonomous digital workforces. Precision-engineered. Field-tested. Scaled for impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button onClick={() => setIsModalOpen(true)} size="lg" className="w-full sm:w-auto group">
                Request a System Audit <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            {/* Live System Status Mockup */}
            <div className="mt-20 relative mx-auto bg-black/40 border border-[#0ff]/20 rounded-xl p-4 md:p-6 backdrop-blur-xl shadow-2xl max-w-3xl overflow-hidden group">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0ff]/50 to-transparent"></div>
              <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <Terminal className="h-5 w-5 text-gray-500" />
                  <span className="text-sm font-mono text-gray-400">master_control_node</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-mono text-green-400 uppercase tracking-widest">System Operational</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-left">
                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                  <div className="text-xs text-gray-500 font-mono mb-1">Global Latency</div>
                  <div className="text-xl text-white font-mono">124<span className="text-sm text-gray-500">ms</span></div>
                  <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#0ff] w-[87%] shadow-[0_0_8px_#0ff]"></div>
                  </div>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                  <div className="text-xs text-gray-500 font-mono mb-1">Active Agents</div>
                  <div className="text-xl text-white font-mono">1,402</div>
                  <div className="text-xs text-green-400 mt-2 flex items-center gap-1"><ArrowRight className="h-3 w-3 -rotate-45" /> +12% this hour</div>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                  <div className="text-xs text-gray-500 font-mono mb-1">Compute Load</div>
                  <div className="text-xl text-white font-mono">42.8<span className="text-sm text-gray-500">%</span></div>
                  <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 w-[42%] shadow-[0_0_8px_purple]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <div className="py-10 border-b border-white/5 bg-[#020202] overflow-hidden relative flex">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020202] to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020202] to-transparent z-10"></div>
        <div className="flex w-max animate-marquee space-x-16 items-center flex-nowrap px-8">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex space-x-16 items-center">
              <div className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-default whitespace-nowrap">OpenAI</div>
              <div className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-default whitespace-nowrap">Anthropic</div>
              <div className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-default whitespace-nowrap">Pinecone</div>
              <div className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-default whitespace-nowrap">n8n</div>
              <div className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-default whitespace-nowrap">Make.com</div>
              <div className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-default whitespace-nowrap">Retell AI</div>
              <div className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-default whitespace-nowrap">Twilio</div>
              <div className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-default whitespace-nowrap">Supabase</div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Grid */}
      <section className="py-12 relative overflow-hidden bg-[#020202]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Core <span className="text-[#0ff]">Capabilities</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Hardware-level reliability applied to software architecture. We build systems that don't sleep, don't deviate, and don't fail.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-gradient-to-b from-white/5 to-transparent p-8 rounded-2xl border border-white/10 hover:border-[#0ff]/40 hover:shadow-[0_0_40px_rgba(0,255,255,0.1)] hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0ff]/10 blur-[40px] group-hover:bg-[#0ff]/20 group-hover:blur-[60px] transition-all duration-500"></div>
              <div className="w-14 h-14 rounded-xl bg-[#0ff]/10 flex items-center justify-center mb-8 border border-[#0ff]/20 group-hover:scale-110 group-hover:shadow-[0_0_15px_#0ff] transition-all duration-500">
                <Phone className="h-6 w-6 text-[#0ff] group-hover:animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Autonomous Voice Agents</h3>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Latency: &lt; 500ms</div>
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Stack: Vapi/Retell</div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-8">
                Deploy conversational AI that handles inbound sales, customer support, and appointment scheduling over the phone.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Low-Latency:</strong> Sub-500ms response times for human-like conversational fluidity.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Database className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>CRM Integration:</strong> Native read/write access to Salesforce, Hubspot, and customized DBs.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>24/7 Availability:</strong> Infinite concurrent call capacity with zero downtime.</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-b from-white/5 to-transparent p-8 rounded-2xl border border-white/10 hover:border-[#0ff]/40 hover:shadow-[0_0_40px_rgba(0,255,255,0.1)] hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0ff]/10 blur-[40px] group-hover:bg-[#0ff]/20 group-hover:blur-[60px] transition-all duration-500"></div>
              <div className="w-14 h-14 rounded-xl bg-[#0ff]/10 flex items-center justify-center mb-8 border border-[#0ff]/20 group-hover:scale-110 group-hover:shadow-[0_0_15px_#0ff] transition-all duration-500">
                <Server className="h-6 w-6 text-[#0ff] group-hover:animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Custom RAG & Knowledge Oracles</h3>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Accuracy: 99.9%</div>
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Stack: Pinecone/LangChain</div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-8">
                Transform your unstructured corporate data into an instantaneous, queryable intelligence layer.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Hallucination-Free:</strong> Strict adherence to injected context with forced citation mapping.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Private Vector Databases:</strong> Fully isolated Pinecone/Milvus instances for data sovereignty.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Database className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Proprietary Docs:</strong> Ingest PDFs, wikis, standard operating procedures, and codebase repos.</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-b from-white/5 to-transparent p-8 rounded-2xl border border-white/10 hover:border-[#0ff]/40 hover:shadow-[0_0_40px_rgba(0,255,255,0.1)] hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0ff]/10 blur-[40px] group-hover:bg-[#0ff]/20 group-hover:blur-[60px] transition-all duration-500"></div>
              <div className="w-14 h-14 rounded-xl bg-[#0ff]/10 flex items-center justify-center mb-8 border border-[#0ff]/20 group-hover:scale-110 group-hover:shadow-[0_0_15px_#0ff] transition-all duration-500">
                <Workflow className="h-6 w-6 text-[#0ff] group-hover:animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Agentic Workflow Orchestration</h3>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Uptime: 99.99%</div>
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Stack: CrewAI/AutoGen</div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-8">
                Replace linear scripts with goal-oriented AI crews that can reason, delegate, and execute complex multi-step tasks.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Bot className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Multi-Agent Crews:</strong> Deploying Researcher, Analyst, and Writer roles that collaborate natively.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Activity className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Self-Correction:</strong> Systems that evaluate their own output and retry or pivot upon failure.</span>
                </li>
                <li className="flex items-start gap-3">
                  <GitBranch className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Circuit Breaker Logic:</strong> Hard-coded safeguards preventing run-away execution or API loops.</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-gradient-to-b from-white/5 to-transparent p-8 rounded-2xl border border-white/10 hover:border-[#0ff]/40 hover:shadow-[0_0_40px_rgba(0,255,255,0.1)] hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0ff]/10 blur-[40px] group-hover:bg-[#0ff]/20 group-hover:blur-[60px] transition-all duration-500"></div>
              <div className="w-14 h-14 rounded-xl bg-[#0ff]/10 flex items-center justify-center mb-8 border border-[#0ff]/20 group-hover:scale-110 group-hover:shadow-[0_0_15px_#0ff] transition-all duration-500">
                <GraduationCap className="h-6 w-6 text-[#0ff] group-hover:animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Corporate Training & Audits</h3>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Format: On-Site/Remote</div>
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Yield: +40% Efficiency</div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-8">
                Empower your workforce with AI literacy. We conduct deep-dive business audits to identify automation opportunities and train your team on how to leverage them.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Activity className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Business Audits:</strong> Comprehensive analysis to determine exact AI services and ROI potential for your company.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Bot className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>AI Literacy:</strong> Demystifying AI for non-technical teams, explaining what AI is and how it drives value.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Workflow className="h-5 w-5 text-[#0ff] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300"><strong>Custom Workshops:</strong> Hands-on training sessions tailored to your specific industry and operational bottlenecks.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Case Studies */}
      <section className="py-12 relative overflow-hidden bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Proven <span className="text-[#0ff]">ROI Metrics</span></h2>
              <p className="text-gray-400 text-lg">
                We don't sell software; we sell operational capacity. See how our engineered agents impact the bottom line.
              </p>
            </div>
            <Button onClick={() => setIsModalOpen(true)} className="mt-8 md:mt-0 shrink-0">
              Calculate Your ROI
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Case Study 1 */}
            <div className="bg-black border border-white/10 rounded-2xl p-8 hover:border-[#0ff]/40 transition-colors">
              <div className="flex justify-between items-start mb-12">
                <div className="text-sm font-mono text-gray-500 border border-white/10 px-3 py-1 rounded-full">B2B Logistics</div>
                <div className="w-10 h-10 rounded-full bg-[#0ff]/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-[#0ff]" />
                </div>
              </div>
              <div className="mb-8">
                <div className="text-4xl font-bold text-white mb-2">94<span className="text-2xl text-[#0ff]">%</span></div>
                <div className="text-sm font-medium text-gray-400 uppercase tracking-widest">Call Resolution Rate</div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-6">
                Deployed a Tier-1 Voice Agent to handle dispatch routing and driver check-ins, eliminating weekend overtime for the entire dispatch team.
              </p>
            </div>

            {/* Case Study 2 */}
            <div className="bg-black border border-white/10 rounded-2xl p-8 hover:border-[#0ff]/40 transition-colors">
              <div className="flex justify-between items-start mb-12">
                <div className="text-sm font-mono text-gray-500 border border-white/10 px-3 py-1 rounded-full">Legal Tech Firm</div>
                <div className="w-10 h-10 rounded-full bg-[#0ff]/10 flex items-center justify-center">
                  <Server className="h-5 w-5 text-[#0ff]" />
                </div>
              </div>
              <div className="mb-8">
                <div className="text-4xl font-bold text-white mb-2">12,000<span className="text-2xl text-[#0ff]">+</span></div>
                <div className="text-sm font-medium text-gray-400 uppercase tracking-widest">Hours Saved / Year</div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-6">
                Engineered a custom RAG pipeline over their proprietary contract database, accelerating paralegal research from 4 hours to 4 seconds per query.
              </p>
            </div>

            {/* Case Study 3 */}
            <div className="bg-black border border-white/10 rounded-2xl p-8 hover:border-[#0ff]/40 transition-colors">
              <div className="flex justify-between items-start mb-12">
                <div className="text-sm font-mono text-gray-500 border border-white/10 px-3 py-1 rounded-full">Real Estate Agency</div>
                <div className="w-10 h-10 rounded-full bg-[#0ff]/10 flex items-center justify-center">
                  <Workflow className="h-5 w-5 text-[#0ff]" />
                </div>
              </div>
              <div className="mb-8">
                <div className="text-4xl font-bold text-white mb-2">2.4<span className="text-2xl text-[#0ff]">min</span></div>
                <div className="text-sm font-medium text-gray-400 uppercase tracking-widest">Lead to Contact Time</div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-6">
                Built a multi-agent orchestration workflow to instantly score incoming Zillow leads, draft personalized emails, and trigger SMS follow-ups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Nova Methodology */}
      <section className="py-12 relative overflow-hidden border-t border-white/5">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0ff]/5 rounded-full blur-[100px] z-[-1]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">The <span className="text-[#0ff]">Nova Methodology</span></h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Our 3-step process is directly inspired by semiconductor manufacturing. We don't just write code; we engineer processes.
            </p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#0ff]/30 to-transparent"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {/* Step 1 */}
              <div className="relative group">
                <div className="w-24 h-24 mx-auto bg-black border border-[#0ff]/30 rounded-2xl flex items-center justify-center mb-8 relative z-10 group-hover:border-[#0ff] transition-colors shadow-[0_0_20px_rgba(0,113,197,0.1)] group-hover:shadow-[0_0_30px_rgba(0,113,197,0.3)] backdrop-blur-md">
                  <span className="text-3xl font-black text-[#0ff]">01</span>
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold text-white mb-4">Discovery & Scoping</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    Mapping your manual bottlenecks to identify high-yield automation targets.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative group">
                <div className="w-24 h-24 mx-auto bg-black border border-[#0ff]/30 rounded-2xl flex items-center justify-center mb-8 relative z-10 group-hover:border-[#0ff] transition-colors shadow-[0_0_20px_rgba(0,113,197,0.1)] group-hover:shadow-[0_0_30px_rgba(0,113,197,0.3)] backdrop-blur-md">
                  <span className="text-3xl font-black text-[#0ff]">02</span>
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold text-white mb-4">Prototyping & Yield-Testing</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    Building the agent in a sandbox. We engineer the prompts, connect tools, and exhaustive test.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative group">
                <div className="w-24 h-24 mx-auto bg-black border border-[#0ff]/30 rounded-2xl flex items-center justify-center mb-8 relative z-10 group-hover:border-[#0ff] transition-colors shadow-[0_0_20px_rgba(0,113,197,0.1)] group-hover:shadow-[0_0_30px_rgba(0,113,197,0.3)] backdrop-blur-md">
                  <span className="text-3xl font-black text-[#0ff]">03</span>
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold text-white mb-4">High-Volume Deployment</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    Scaling the agent across your enterprise with robust logging and observability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global CTA Header */}
      <section className="py-16 relative overflow-hidden bg-gradient-to-b from-transparent to-[#0ff]/10 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="w-20 h-20 mx-auto bg-[#0ff]/20 rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(0,113,197,0.4)] border border-[#0ff]/40">
            <Activity className="h-8 w-8 text-[#0ff]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Ready to automate your operations at the <span className="text-[#0ff]">Professional Engineering Standard?</span></h2>
          <Button onClick={() => setIsModalOpen(true)} size="lg" className="px-8 py-6 text-lg font-bold">
            Book A Strategy Call Today
          </Button>
        </div>
      </section>

      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
