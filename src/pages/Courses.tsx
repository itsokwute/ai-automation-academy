import { BookOpen, Code, Database, Bot, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const courses = [
  {
    icon: <Code className="h-8 w-8 text-[#0ff]" />,
    title: "Foundations of No-Code Automation",
    level: "Beginner",
    metrics: { stack: "n8n, Make, Zapier", timeToDeploy: "1-2 Days" },
    description: "Master the building blocks of modern automation without writing a single line of code. This course dives deep into connecting your favorite apps and data sources using industry-leading platforms like Zapier, Make, and n8n.",
    goal: "Move from manual tasks to visual workflow logic without writing code.",
    modules: [
      {
        title: "Module 1: The Automation Mindset",
        lessons: [
          "Triggers vs. Actions: Understanding the linear flow of logic.",
          "Mapping your first business process: \"The Paper-to-Digital\" framework."
        ]
      },
      {
        title: "Module 2: Essential Tooling (n8n, Make, Zapier)",
        lessons: [
          "Setting up your environment (Cloud vs. Self-hosted Docker).",
          "Navigating the Canvas: Nodes, Connections, and Execution Logs."
        ]
      },
      {
        title: "Module 3: Data Management & APIs",
        lessons: [
          "Intro to JSON: How computers talk to each other.",
          "Webhooks: Real-time data catching from external apps.",
          "HTTP Request nodes: Connecting to tools without native integrations."
        ]
      },
      {
        title: "Module 4: Logic & Flow Control",
        lessons: [
          "Conditional branching (If/Else) and Switches.",
          "Error handling: Building \"Self-Healing\" workflows that don't break."
        ]
      }
    ],
    capstone: "Build a multi-step Lead Intake system that qualifies prospects and notifies Slack."
  },
  {
    icon: <Bot className="h-8 w-8 text-[#b026ff]" />,
    title: "Advanced AI Chatbots & Voice Agents",
    level: "Intermediate",
    metrics: { stack: "Vapi, Retell AI", timeToDeploy: "3-5 Days" },
    description: "Go beyond simple text responders and build conversational agents that actually solve problems. Learn to integrate voice capabilities using Retell and Vapi for human-like telephony interactions.",
    goal: "Deploy high-fidelity, low-latency agents that handle real-world conversations.",
    modules: [
      {
        title: "Module 1: Conversational Design",
        lessons: [
          "Crafting \"Agent Personas\": Tone, pacing, and instructions.",
          "Instruction Engineering: Preventing hallucinations in customer-facing bots."
        ]
      },
      {
        title: "Module 2: Voice Architecture (Retell AI & Vapi)",
        lessons: [
          "Low-latency telephony: SIP trunking and number provisioning.",
          "Handling Interruptions (Barge-in logic) and backchanneling (\"Uh-huh\", \"Got it\")."
        ]
      },
      {
        title: "Module 3: Real-Time Data Injection",
        lessons: [
          "Tool Calling: Enabling voice agents to book appointments on Google Calendar.",
          "Contextual Cues: Transitioning between conversation nodes based on intent."
        ]
      },
      {
        title: "Module 4: Testing & Iteration",
        lessons: [
          "Simulating high-stress calls and \"No-Match\" scenario handling.",
          "Analytics: Monitoring resolution rates and customer sentiment."
        ]
      }
    ],
    capstone: "Deploy a 24/7 AI Receptionist capable of booking a dentist appointment and handling rescheduling requests."
  },
  {
    id: "enterprise-rag",
    icon: <Database className="h-8 w-8 text-[#0ea5e9]" />,
    title: "Enterprise RAG Systems",
    level: "Advanced",
    metrics: { stack: "Pinecone, LangChain", timeToDeploy: "1-2 Weeks" },
    description: "Unlock the true power of Large Language Models by anchoring them to your proprietary data. This module explores Retrieval-Augmented Generation (RAG) using advanced vector databases like Pinecone and LangChain.",
    goal: "Ground AI responses in private, proprietary data for factual accuracy.",
    modules: [
      {
        title: "Module 1: RAG Foundations & Data Ingestion",
        lessons: [
          "Chunking Strategies: Parent-Document vs. Sentence-level splitting.",
          "Embedding Models: Choosing the right vector representation (OpenAI vs. Cohere)."
        ]
      },
      {
        title: "Module 2: Vector Database Engineering",
        lessons: [
          "Managing high-volume data in Pinecone and Weaviate.",
          "Metadata Filtering: Implementing role-based access control (RBAC) in retrieval."
        ]
      },
      {
        title: "Module 3: Retrieval Strategies",
        lessons: [
          "Hybrid Search: Combining semantic (vector) search with keyword (BM25) search.",
          "Reranking: Using Cohere Rerank to surface the most relevant context."
        ]
      },
      {
        title: "Module 4: Evaluation & Observability",
        lessons: [
          "Measuring accuracy with RAGAS (Faithfulness, Relevancy, Answer Correctness).",
          "Monitoring for \"Drift\" in data performance over time."
        ]
      }
    ],
    capstone: "Build a \"Knowledge Oracle\" for a company's internal 500-page HR handbook with verifiable citations."
  },
  {
    id: "agentic-workflows",
    icon: <BookOpen className="h-8 w-8 text-[#0ff]" />,
    title: "Agentic Workflows & Orchestration",
    level: "Expert",
    metrics: { stack: "CrewAI, AutoGen", timeToDeploy: "2-4 Weeks" },
    description: "Step into the cutting-edge realm of multi-agent systems where AI workers collaborate to achieve complex goals. Transform from an AI user into an AI manager orchestrating your own digital workforce.",
    goal: "Orchestrate a digital workforce where multiple specialized agents collaborate.",
    modules: [
      {
        title: "Module 1: Multi-Agent Frameworks (CrewAI, AutoGen)",
        lessons: [
          "The \"Manager\" Pattern: Centralized vs. Decentralized coordination.",
          "Task Decomposition: Breaking complex projects into agent-sized bites."
        ]
      },
      {
        title: "Module 2: Agentic Memory & State",
        lessons: [
          "Short-term vs. Long-term memory: Using Vector DBs as \"external brains\" for agents.",
          "State Management: Passing data between specialized agents without loss."
        ]
      },
      {
        title: "Module 3: Tool Creation & API Delegation",
        lessons: [
          "Building custom tools for agents (Web Search, Code Execution, SQL querying).",
          "Human-in-the-Loop (HITL): Building \"Approval Gates\" into autonomous workflows."
        ]
      },
      {
        title: "Module 4: Cognitive Resource Allocation",
        lessons: [
          "Reasoning Architectures: ReAct (Reason + Act) and Chain-of-Thought patterns.",
          "Security: Protecting agentic ecosystems from prompt injection and infinite loops."
        ]
      }
    ],
    capstone: "Build an autonomous \"Marketing Agency\" consisting of a Researcher Agent, a Writer Agent, and a Critic Agent that publishes SEO-optimized articles."
  }
];

export default function Courses() {
  const [openPanels, setOpenPanels] = useState<Record<number, boolean>>({});

  const togglePanel = (index: number) => {
    setOpenPanels(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#050505]">
      <Helmet>
        <title>Curriculum | AI Automation Agency</title>
        <meta name="description" content="Master the Agentic Era with our Professional AI Engineering curriculum. Build production-ready automations from beginner to expert." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="courses-top" className="scroll-mt-28 text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Flagship <span className="text-[#0ff]">Curriculum</span></h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive bootcamps designed to take you from a curious beginner to an elite AI Automation Engineer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {courses.map((course, idx) => (
            <div key={idx} id={course.id} className="scroll-mt-28 glass-card p-8 group hover:border-[#0ff]/30 transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-white/10 transition-colors">
                  {course.icon}
                </div>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${
                  course.level === 'Beginner' ? 'border-green-500/50 text-green-400 bg-green-500/10' :
                  course.level === 'Intermediate' ? 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10' :
                  course.level === 'Advanced' ? 'border-orange-500/50 text-orange-400 bg-orange-500/10' :
                  'border-red-500/50 text-red-400 bg-red-500/10'
                }`}>
                  {course.level}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{course.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1.5 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Stack: {course.metrics.stack}</div>
                <div className="bg-black/40 border border-white/10 rounded px-3 py-1.5 text-[11px] font-mono text-[#0ff] tracking-wider uppercase">Deploy: {course.metrics.timeToDeploy}</div>
              </div>
              
              <div className="flex flex-col flex-grow">
                <button 
                  onClick={() => togglePanel(idx)}
                  className="flex items-center justify-between w-full mb-6 p-4 rounded-lg bg-black/40 border border-white/5 hover:bg-white/5 transition-colors text-left"
                >
                  <div>
                    <span className="text-sm font-bold text-[#0ff]">Goal:</span> <span className="text-sm text-gray-300">{course.goal}</span>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-gray-400 shrink-0 transition-transform duration-300 ${openPanels[idx] ? 'rotate-180' : ''}`} />
                </button>

                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openPanels[idx] ? 'max-h-[2000px] opacity-100 mb-8' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="space-y-6">
                    {course.modules.map((mod, modIdx) => (
                      <div key={modIdx}>
                        <h4 className="text-sm font-semibold text-white mb-3 tracking-wide">{mod.title}</h4>
                        <ul className="space-y-2">
                          {mod.lessons.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-400 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-[#0ea5e9] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-4 p-4 rounded-lg text-sm bg-gradient-to-r from-[#b026ff]/10 to-[#0ff]/10 border border-white/10 shadow-[0_0_15px_rgba(0,255,255,0.05)]">
                  <strong className="text-white block mb-2 tracking-wide uppercase text-xs">Capstone Project:</strong>
                  <span className="text-gray-300 leading-relaxed">{course.capstone}</span>
                </div>
              </div>

              <div className="mt-auto pt-6">
                <Link to="/pricing">
                  <Button variant="outline" className="w-full group-hover:text-white group-hover:border-white/50 cursor-pointer">
                    View Pricing <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
