import { 
  LayoutDashboard, Users, CreditCard, Settings, GraduationCap, 
  Cpu, Zap, Activity, ChevronDown, Shield, Key, Eye, EyeOff, 
  ChevronRight, DownloadCloud, Map, Clock, X, LogOut
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const capstoneJson = {
  "name": "Academy_Beginner_Capstone_Lead_Engine",
  "nodes": [
    { "parameters": { "httpMethod": "POST", "path": "lead-intake", "options": {} }, "name": "Webhook", "type": "n8n-nodes-base.webhook", "typeVersion": 1, "position": [250, 300] },
    { "parameters": { "model": "gpt-4o", "messages": [ { "content": "Analyze this lead: {{ $json.body.message }}. Determine if they are interested in AI Automation. Return a JSON: { \"qualified\": true/false, \"reason\": \"string\" }" } ] }, "name": "AI Qualification", "type": "n8n-nodes-base.openAi", "typeVersion": 1, "position": [470, 300] },
    { "parameters": { "conditions": { "boolean": [ { "value1": "={{ $json.qualified }}", "value2": true } ] } }, "name": "Is Qualified?", "type": "n8n-nodes-base.if", "typeVersion": 1, "position": [690, 300] },
    { "parameters": { "channel": "sales-leads", "text": "🚀 New Qualified Lead: {{ $node[\"Webhook\"].json[\"body\"][\"email\"] }}\nReason: {{ $json.reason }}" }, "name": "Slack Notification", "type": "n8n-nodes-base.slack", "typeVersion": 1, "position": [910, 200] }
  ],
  "connections": {
    "Webhook": { "main": [[{ "node": "AI Qualification", "type": "main", "index": 0 }]] },
    "AI Qualification": { "main": [[{ "node": "Is Qualified?", "type": "main", "index": 0 }]] },
    "Is Qualified?": { "main": [[{ "node": "Slack Notification", "type": "main", "index": 0 }]] }
  }
};

export default function StudentPortal() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { user, isAuthenticated, logout, isLoading } = useAuth();
  const navigate = useNavigate();
  
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading || !isAuthenticated) {
    return <div className="min-h-screen bg-[#050505] flex items-center justify-center text-[#0ff]">Initializing Secure Session...</div>;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Breadcrumbs generator
  const getBreadcrumbs = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard > Overview';
      case 'courses': return 'Dashboard > My Courses';
      case 'resources': return 'Dashboard > My Courses > Resource Library';
      case 'lab': return 'Dashboard > Agent Lab > RAG Assistant';
      case 'billing': return 'Dashboard > Billing';
      case 'settings': return 'Dashboard > System Settings > Security Vault';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-20 flex">
      <Helmet>
        <title>Agentic OS | Student Portal</title>
        <meta name="description" content="Secure student portal for governing keys, analyzing API logs, and deploying production agents." />
      </Helmet>
      {/* Side Navigation */}
      <aside className="w-64 border-r border-white/10 glass hidden lg:flex flex-col fixed h-full z-40">
        <div className="p-6 flex-1 flex flex-col">
          
          {/* User Dropdown */}
          <div className="relative mb-8">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between p-2 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 p-[2px]">
                  <img src="/joseph_ikogho.jpg" alt="Student Profile" className="w-full h-full rounded-full object-cover" />
                </div>
                <div className="text-left">
                  <div className="text-white font-semibold text-sm">Joseph Developer</div>
                  <div className="text-xs text-gray-400">Pro Tier Member</div>
                </div>
              </div>
              <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDropdownOpen && (
              <div className="absolute top-full left-0 w-full mt-2 bg-[#0a0a0c] border border-white/10 rounded-lg shadow-xl p-3 z-50">
                <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2 px-2">Account</div>
                <div className="flex items-center justify-between px-2 py-2">
                  <span className="text-sm text-gray-300 flex items-center gap-2"><Shield className="h-4 w-4 text-[#0ff]" /> Enable MFA</span>
                  <button 
                    onClick={() => setMfaEnabled(!mfaEnabled)}
                    className={`w-8 h-4 rounded-full relative transition-colors ${mfaEnabled ? 'bg-[#0ff]' : 'bg-gray-600'}`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${mfaEnabled ? 'translate-x-4' : ''}`}></div>
                  </button>
                </div>
                <div className="border-t border-white/10 my-1"></div>
                <button className="w-full text-left px-2 py-1.5 text-sm text-red-400 hover:text-red-300 transition-colors">Sign Out</button>
              </div>
            )}
          </div>

          <nav className="space-y-1">
            <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <LayoutDashboard className={`h-5 w-5 ${activeTab === 'dashboard' ? 'text-[#0ea5e9]' : ''}`} />
              <span className="font-medium">Dashboard</span>
            </button>
            <button onClick={() => setActiveTab('courses')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'courses' ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <GraduationCap className={`h-5 w-5 ${activeTab === 'courses' ? 'text-[#0ea5e9]' : ''}`} />
              <span className="font-medium">My Courses</span>
            </button>
            <button onClick={() => setActiveTab('resources')} className={`w-full flex items-center gap-3 px-4 py-3 ml-2 rounded-lg transition-colors border-l-2 ${activeTab === 'resources' ? 'border-[#0ea5e9] text-white bg-white/5' : 'border-transparent text-gray-500 hover:text-white hover:bg-white/5'}`}>
              <DownloadCloud className={`h-4 w-4 ${activeTab === 'resources' ? 'text-[#0ea5e9]' : ''}`} />
              <span className="font-medium text-sm">Resource Library</span>
            </button>
            <button onClick={() => setActiveTab('lab')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'lab' ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <Cpu className={`h-5 w-5 ${activeTab === 'lab' ? 'text-[#0ea5e9]' : ''}`} />
              <span className="font-medium">Agent Lab</span>
            </button>
            <button onClick={() => setActiveTab('billing')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'billing' ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <CreditCard className={`h-5 w-5 ${activeTab === 'billing' ? 'text-[#0ea5e9]' : ''}`} />
              <span className="font-medium">Billing</span>
            </button>
            <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'settings' ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <Settings className={`h-5 w-5 ${activeTab === 'settings' ? 'text-[#0ea5e9]' : ''}`} />
              <span className="font-medium">Settings</span>
            </button>
          </nav>
          <div className="mt-8">
            <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm transition-colors text-gray-400 hover:text-white hover:bg-white/5 disabled:opacity-50 cursor-pointer">
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
        
        {/* User Card */}
        <div className="p-4 border-t border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0ea5e9]/20 border border-[#0ea5e9]/30 flex items-center justify-center text-[#0ff] font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'OP'}
            </div>
            <div className="overflow-hidden">
              <div className="text-sm font-medium text-white truncate">{user?.name || 'Operator'}</div>
              <div className="text-xs text-gray-500 truncate">{user?.email || 'System Admin'}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-8 relative overflow-hidden flex flex-col">
        {/* Semiconductor Pattern */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)', 
                      backgroundSize: '32px 32px, 64px 64px, 64px 64px' }}>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto w-full">
          {/* Breadcrumbs */}
          <div className="flex items-center text-xs font-medium text-gray-500 mb-6 uppercase tracking-wider">
            {getBreadcrumbs().split(' > ').map((crumb, idx, arr) => (
              <span key={idx} className="flex items-center">
                <span className={idx === arr.length - 1 ? 'text-[#0ff]' : 'hover:text-gray-300 cursor-pointer transition-colors'}>{crumb}</span>
                {idx < arr.length - 1 && <ChevronRight className="h-4 w-4 mx-1" />}
              </span>
            ))}
          </div>

          <header className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">
                {activeTab === 'settings' ? 'System Settings' : 
                 activeTab === 'resources' ? 'Enterprise-Grade SOPs' : 
                 'Welcome back, Joseph'}
              </h1>
              <p className="text-gray-400 text-sm">
                {activeTab === 'settings' ? 'Manage your API keys and security configurations.' : 
                 activeTab === 'resources' ? 'Download official Process Engineering templates.' :
                 'Here is the status of your agentic OS.'}
              </p>
            </div>
            {activeTab === 'dashboard' && (
              <button className="bg-white/5 border border-white/10 text-white px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer">
                <Zap className="h-4 w-4 text-[#0ff]" /> Quick Deploy
              </button>
            )}
          </header>

          {/* Tab Content Rendering */}
          {activeTab === 'dashboard' && (
            <div className="animate-in fade-in duration-300">
              {/* Compute Resources Banner - Visual Hierarchy Shift */}
              <div className="glass-card p-6 border border-white/10 mb-6 bg-gray-900/40">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm font-medium mb-1">
                      <Cpu className="h-4 w-4" /> Global Compute Allocation
                    </div>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-3xl font-bold text-white">$12.50</h3>
                      <span className="text-gray-500 text-sm">/ $50.00 Limit</span>
                    </div>
                  </div>
                  <div className="flex-1 max-w-md w-full">
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-[#0ea5e9]">25% Burned</span>
                      <span className="text-gray-500">Est. runtime: 14 days</span>
                    </div>
                    <div className="w-full bg-black border border-white/10 rounded-full h-2">
                      <div className="bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] h-2 rounded-full shadow-sm" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Operational Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Active Agents */}
                <div className="glass-card p-6 border border-white/10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-gray-400 text-sm font-medium mb-1">Active Agents</p>
                      <h3 className="text-3xl font-bold text-white">3</h3>
                    </div>
                    <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                      <Users className="h-6 w-6 text-[#0ea5e9]" />
                    </div>
                  </div>
                  <div className="flex items-center text-xs text-green-400 bg-green-400/10 w-fit px-2 py-1 rounded-full border border-green-500/20">
                    <Activity className="h-3 w-3 mr-1" /> All systems nominal
                  </div>
                </div>

                {/* Certification */}
                <div className="glass-card p-6 border border-white/10 cursor-pointer hover:bg-white/5 transition-colors group" onClick={() => setShowRoadmap(true)}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-gray-400 text-sm font-medium mb-1">Fab-Level 9 Certification</p>
                      <h3 className="text-lg font-bold text-white group-hover:text-[#0ff] transition-colors flex items-center gap-2">In Progress <Map className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" /></h3>
                    </div>
                    <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                      <GraduationCap className="h-6 w-6 text-[#0ea5e9]" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-400">Capstone Project</span>
                      <span className="text-[#0ff]">75%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div className="bg-gradient-to-r from-[#0ea5e9] to-[#0ff] h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Templates */}
              <div className="glass-card p-6 mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-[#0ea5e9]/20 rounded-lg">
                    <LayoutDashboard className="h-5 w-5 text-[#0ea5e9]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Project Templates</h3>
                </div>
                
                <div className="bg-black/50 border border-white/5 rounded-xl p-5">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                    <h4 className="text-white font-semibold flex items-center gap-2">
                      <span className="text-xs bg-[#0ff]/20 text-[#0ff] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Capstone</span>
                      n8n Lead Intake Pipeline
                    </h4>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(JSON.stringify(capstoneJson, null, 2));
                          alert('JSON Copied to clipboard!');
                        }}
                        className="bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-3 py-1.5 rounded text-sm transition-colors border border-white/10 flex items-center justify-center gap-2 cursor-pointer flex-1"
                      >
                        Copy JSON
                      </button>
                      <a href="https://n8n.io" target="_blank" rel="noreferrer" className="bg-[#b026ff]/20 hover:bg-[#b026ff]/30 text-[#e0a6ff] hover:text-white px-3 py-1.5 rounded text-sm transition-colors border border-[#b026ff]/30 flex items-center justify-center gap-2 cursor-pointer flex-1 whitespace-nowrap">
                        Direct Export to n8n <ChevronRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 mb-4">
                    Paste this JSON workflow directly into your n8n canvas to import the completed lead qualification pipeline.
                  </p>
                  <div className="bg-[#050505] rounded-lg border border-white/10 p-4 max-h-48 overflow-y-auto">
                    <pre className="text-xs text-[#0ea5e9] font-mono whitespace-pre-wrap">
                      {JSON.stringify(capstoneJson, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-bold text-white mb-6">Recent Deployments</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Customer Support Bot (Tier 1)', status: 'Running', time: 'Just now', calls: '142', live: true },
                    { name: 'Lead Enrichment Pipeline', status: 'Running', time: '5 hours ago', calls: '89', live: false },
                    { name: 'Invoice Processing Automation', status: 'Paused', time: '1 day ago', calls: '0', live: false },
                  ].map((deployment, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          {deployment.live && (
                            <span className="absolute -inset-1 blur-[3px] rounded-full bg-green-500 opacity-30 animate-pulse"></span>
                          )}
                          <div className={`relative w-2 h-2 rounded-full ${deployment.status === 'Running' ? (deployment.live ? 'bg-green-400' : 'bg-[#0ea5e9] shadow-sm') : 'bg-gray-500'}`}></div>
                        </div>
                        <div>
                          <h4 className="flex items-center gap-2 text-white font-medium text-sm">
                            {deployment.name}
                            {deployment.live && <span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider animate-pulse">Live Pulse</span>}
                          </h4>
                          <p className="text-xs text-gray-400"><Clock className="inline h-3 w-3 mr-1" />{deployment.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-300">{deployment.calls} API Calls</div>
                        <div className="text-xs text-gray-500">{deployment.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="animate-in fade-in duration-300">
              <div className="glass-card p-8 border-[#0ff]/20">
                <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                  <div className="p-2 bg-[#0ff]/10 rounded-lg">
                    <Key className="h-6 w-6 text-[#0ff]" />
                  </div>
                  <h2 className="text-2xl font-bold text-white flex-1">Security Vault</h2>
                  <div className="text-xs text-center border border-[#0ff]/30 bg-[#0ff]/10 text-[#0ff] px-2 py-1 rounded">AES-256 Encrypted</div>
                </div>
                
                <p className="text-gray-400 text-sm mb-8">
                  Manage your encrypted API keys. Keys are stored securely and injected into your Agentic OS at runtime.
                </p>

                <div className="space-y-6">
                  {[
                    { provider: 'OpenAI API Key', key: 'sk-proj-***************************8f3A', lastUsed: '5 mins ago' },
                    { provider: 'Anthropic API Key', key: 'sk-ant-api03-********************a91B', lastUsed: '2 days ago' },
                    { provider: 'Pinecone Environment', key: 'gcp-starter-********************1a2Z', lastUsed: '1 hour ago' },
                  ].map((api, idx) => (
                    <div key={idx} className="bg-black/40 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <h4 className="text-white font-medium mb-1">{api.provider}</h4>
                        <p className="text-xs text-gray-500">Last used: {api.lastUsed}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="bg-[#050505] border border-white/10 rounded-md px-3 py-1.5 flex items-center gap-2 w-full sm:w-auto">
                          <code className="text-xs text-[#0ea5e9] font-mono w-48 truncate">
                            {showApiKey ? api.key.replace(/\*/g, 'a') : api.key}
                          </code>
                          <button onClick={() => setShowApiKey(!showApiKey)} className="text-gray-500 hover:text-white transition-colors cursor-pointer">
                            {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                        <button className="text-xs text-gray-400 hover:text-red-400 transition-colors px-2 py-1 border border-transparent hover:border-red-400/30 rounded cursor-pointer">Revoke</button>
                      </div>
                    </div>
                  ))}

                  <button className="w-full border-2 border-dashed border-white/20 hover:border-[#0ff]/50 text-gray-400 hover:text-[#0ff] transition-colors rounded-xl p-4 flex items-center justify-center gap-2 cursor-pointer">
                    <Key className="h-4 w-4" /> Add New API Key
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="animate-in fade-in duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Enterprise-Grade Fab 9 Testing Protocol', type: 'PDF', size: '2.4 MB' },
                  { title: 'RAG Knowledge Injection Guidelines', type: 'SOP Document', size: '1.1 MB' },
                  { title: 'Agentic Error Fallback Matrix', type: 'Excel Spreadsheet', size: '4.5 MB' },
                  { title: 'Lead Qualification Prompt Engineering', type: 'JSON Master', size: '15 KB' },
                ].map((doc, idx) => (
                  <div key={idx} className="glass-card p-6 flex flex-col justify-between group cursor-pointer hover:border-[#0ea5e9]/50 transition-colors">
                    <div className="mb-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-white group-hover:text-[#0ea5e9] transition-colors">{doc.title}</h3>
                        <DownloadCloud className="h-5 w-5 text-gray-500 group-hover:text-[#0ea5e9] transition-colors shrink-0" />
                      </div>
                      <p className="text-xs font-semibold text-[#0ff] uppercase tracking-wider">{doc.type}</p>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500 pt-4 border-t border-white/10">
                      <span>Internal Academy Resources</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'courses' || activeTab === 'lab' || activeTab === 'billing') && (
            <div className="glass-card p-12 text-center animate-in fade-in duration-300">
              <Cpu className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Module Loading...</h2>
              <p className="text-gray-400">The content for this tab is currently being provisioned.</p>
            </div>
          )}

        </div>
      </main>

      {/* Interactive Roadmap Overlay Modal */}
      {showRoadmap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowRoadmap(false)}></div>
          <div className="relative w-full max-w-3xl glass-card p-8 animate-in zoom-in-95 duration-200">
            <button onClick={() => setShowRoadmap(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer"><X className="h-5 w-5" /></button>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><Map className="h-6 w-6 text-[#0ff]" /> Interactive Learning Path</h2>
            
            <div className="relative border-l-2 border-white/10 ml-4 py-4 space-y-8">
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-600"></div>
                <h3 className="text-lg font-bold text-white leading-none">Novice Fab Protocol</h3>
                <p className="text-sm text-gray-400 mt-1">Foundations of No-code and Webhooks completed.</p>
              </div>
              
              <div className="relative pl-8">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-600"></div>
                <h3 className="text-lg font-bold text-white leading-none">Intermediate Process Engineer</h3>
                <p className="text-sm text-gray-400 mt-1">Chatbots and AI Voice Agent implementations completed.</p>
              </div>
              
              <div className="relative pl-8 bg-gradient-to-r from-[#0ea5e9]/10 to-transparent p-4 rounded-lg border border-[#0ea5e9]/30 -ml-4">
                <div className="absolute -left-[9px] top-4 w-4 h-4 rounded-full bg-[#0ea5e9] animate-pulse"></div>
                <div className="flex justify-between items-center mb-1 pl-4">
                  <h3 className="text-lg font-bold text-white leading-none">Advanced Data Modeler</h3>
                  <span className="text-xs bg-[#0ea5e9]/20 text-[#0ea5e9] px-2 py-0.5 rounded font-bold uppercase">Current Module</span>
                </div>
                <p className="text-sm text-gray-300 mt-1 pl-4">Mastering Pinecone Vector Databases and LangChain retrieval pipelines.</p>
              </div>
              
              <div className="relative pl-8 opacity-50">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-600"></div>
                <h3 className="text-lg font-bold text-gray-300 leading-none">Fab-Level 9 Architect</h3>
                <p className="text-sm text-gray-500 mt-1">Multi-agent workflows and autonomous orchestrations. Locked.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
