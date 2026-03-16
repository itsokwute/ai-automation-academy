import { MessageSquareText, X, Send, Bot } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { faqs } from '../data/faqData';

export default function FloatingBot() {
  const location = useLocation();

  const getGreetingText = () => {
    switch(location.pathname) {
      case '/courses': return "Looking for a bootcamp? I can help you choose the right path.";
      case '/pricing': return "Need help explaining our Enterprise tier? I have all the specs.";
      case '/faq': return "Can't find your answer here? Ask me directly!";
      case '/login': return "Require access? Use your Operator ID to initialize a session.";
      case '/portal': return "Welcome back to your Agentic OS. Ready to deploy?";
      default: return "How can I help automate your workflow today?";
    }
  };

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'bot' | 'user', content: string}[]>([
    { role: 'bot', content: getGreetingText() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset greeting when path changes if chat gets cleared or something, but appending is fine.
    // For now we'll just let the greeting be the first ever message.
  }, [location.pathname]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and retrieve from FAQ
    setTimeout(() => {
      let response = "I'm not exactly sure how to answer that. Please reach out to contact@aiautomation.academy, and a human Operator will assist you.";
      const lowerInput = userMsg.toLowerCase();
      
      let bestMatch = null;
      let maxScore = 0;

      for (const faq of faqs) {
        // Very basic semantic matching based on matching keywords
        const keywords = faq.question.toLowerCase().replace(/[?.,]/g, '').split(' ').filter(w => w.length > 3);
        let score = 0;
        for (const kw of keywords) {
          if (lowerInput.includes(kw)) score++;
        }
        
        // Also check if they mentioned specific course tags
        if ((lowerInput.includes('code') || lowerInput.includes('beginner')) && faq.question.includes('code')) score += 2;
        if (lowerInput.includes('time') && faq.question.includes('time')) score += 2;
        if ((lowerInput.includes('job') || lowerInput.includes('roi')) && faq.question.includes('job')) score += 2;
        if ((lowerInput.includes('api') || lowerInput.includes('cost') || lowerInput.includes('subscription')) && faq.question.includes('API')) score += 2;

        if (score > maxScore) {
          maxScore = score;
          bestMatch = faq;
        }
      }

      if (bestMatch && maxScore > 0) {
        response = bestMatch.answer;
      } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        response = "Hello! " + getGreetingText();
      } else if (lowerInput.includes('audit')) {
        response = "It looks like you're interested in an Audit! Please click 'Request a System Audit' on the Agency Services page to initialize the qualification pipeline.";
      }

      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'bot', content: response }]);
    }, 1500);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full bg-[#0ea5e9] text-white shadow-[0_0_20px_rgba(14,165,233,0.5)] hover:bg-[#0284c7] hover:scale-110 hover:shadow-[0_0_30px_rgba(14,165,233,0.8)] transition-all duration-300 group cursor-pointer focus:outline-none ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}`}
      >
        <MessageSquareText className="h-6 w-6 relative z-10" />
        <span className="absolute top-0 right-0 h-3 w-3 bg-[#0ff] rounded-full shadow-[0_0_8px_var(--color-neon-blue)] animate-pulse"></span>
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-[#050505] border border-[#0ea5e9]/30 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none w-max">
          <div className="font-semibold text-[#0ff] mb-0.5">Nova Agent</div>
          <div className="text-xs text-gray-300">{getGreetingText()}</div>
          <div className="absolute top-1/2 -mt-1.5 -right-3 border-6 border-transparent border-l-[#0ea5e9]/30"></div>
          <div className="absolute top-1/2 -mt-[5px] -right-[10px] border-[5px] border-transparent border-l-[#050505]"></div>
        </div>
      </button>

      {/* Chat Window Overlay */}
      <div 
        className={`fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] bg-[#050505] border border-[#0ea5e9]/30 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}
      >
        {/* Chat Header */}
        <div className="shrink-0 px-4 py-3 bg-gradient-to-r from-[#0ea5e9]/20 to-[#b026ff]/10 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="bg-[#0ea5e9]/20 p-2 rounded-lg border border-[#0ea5e9]/30">
                <Bot className="h-5 w-5 text-[#0ff]" />
              </div>
              <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-[#0ff] rounded-full shadow-[0_0_5px_var(--color-neon-blue)] animate-pulse"></span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Nova Agent</h3>
              <p className="text-[#0ff] text-xs flex items-center gap-1">
                {isTyping ? 'Agent is thinking...' : (
                  <>Online &cdot; Semantic Search Activated</>
                )}
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white transition-colors cursor-pointer p-1 rounded-md hover:bg-white/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/50 custom-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#0ea5e9] text-white rounded-br-sm' 
                    : 'bg-white/10 text-gray-200 border border-white/5 rounded-bl-sm'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white/10 border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
                <div className="w-1.5 h-1.5 bg-[#0ff]/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-[#0ff]/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-[#0ff]/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="shrink-0 p-3 bg-[#050505] border-t border-white/10">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-colors placeholder-gray-500"
            />
            <button 
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2 p-1.5 bg-[#0ea5e9] text-white rounded-full hover:bg-[#0284c7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
