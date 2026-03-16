import { Cpu, Twitter, Linkedin, Github, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Cpu className="h-6 w-6 text-[#0ff]" />
              <span className="text-lg font-bold text-white tracking-wide">
                AI Automation <span className="text-[#0ea5e9]">Academy</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              Empowering builders with cutting-edge AI and No-Code automation skills to forge the agentic workflows of tomorrow.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com/aiautomationacademy" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0ff] transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="https://github.com/aiautomationacademy" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0ff] transition-colors"><Github className="h-5 w-5" /></a>
              <a href="https://linkedin.com/company/aiautomationacademy" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0ff] transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="mailto:contact@aiautomation.academy" className="text-gray-400 hover:text-[#0ff] transition-colors"><Mail className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Courses</h3>
            <ul className="space-y-3">
              <li><Link to="/courses#no-code-automation" className="text-gray-400 hover:text-white text-sm transition-colors">No-Code Automation</Link></li>
              <li><Link to="/courses#ai-chatbots" className="text-gray-400 hover:text-white text-sm transition-colors">AI Chatbots & Voice</Link></li>
              <li><Link to="/courses#enterprise-rag" className="text-gray-400 hover:text-white text-sm transition-colors">Enterprise RAG</Link></li>
              <li><Link to="/courses#agentic-workflows" className="text-gray-400 hover:text-white text-sm transition-colors">Agentic Workflows</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-4">
              <li><Link to="/about" className="text-base text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/about#founder" className="text-base text-gray-400 hover:text-white transition-colors">Founder</Link></li>
              <li><Link to="/faq" className="text-base text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-base text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest AI hacks and tips.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#0ff] text-sm text-white"
              />
              <button 
                type="submit" 
                className="w-full bg-[#0ea5e9] hover:bg-[#0284c7] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
              >
                Get the 2026 AI Roadmap
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AI Automation Agency. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
