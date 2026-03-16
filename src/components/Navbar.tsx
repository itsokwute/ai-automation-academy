import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Cpu } from 'lucide-react';
import { Button } from './Button';
import SystemStatusBar from './SystemStatusBar';

const gatewayLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Agency Services', path: '/agency' },
  { name: 'Academy', path: '/courses#courses-top' },
];

const agencyLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/agency' },
  { name: 'Methodology', path: '/agency#methodology' },
];

const academyLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Courses', path: '/courses#courses-top' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'FAQ', path: '/faq' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAgency = location.pathname.startsWith('/agency');
  
  let currentLinks = gatewayLinks;
  if (isAgency) currentLinks = agencyLinks;
  else if (location.pathname !== '/') currentLinks = academyLinks;

  return (
    <div className="fixed top-0 w-full z-50">
      <SystemStatusBar />
      <nav className="w-full glass border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <Cpu className="h-8 w-8 text-[#0ff] group-hover:drop-shadow-[0_0_10px_rgba(0,255,255,0.8)] transition-all" />
              <span className="text-xl font-bold text-white tracking-wide">
                AI Automation <span className="text-[#0ff]">Agency</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {currentLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-[#0ff] ${
                    location.pathname === link.path ? 'text-[#0ff]' : 'text-gray-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center gap-4">
                <Link to="/login">
                  <Button variant="outline" className="border-white/10 text-gray-300 hover:text-white hover:border-[#0ff]/50 hover:bg-[#0ff]/10 transition-all cursor-pointer">Agency Portal</Button>
                </Link>
                <Link to="/login">
                  <Button variant="neon" className="cursor-pointer">Student Portal</Button>
                </Link>
              </div>
            </div>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass border-t border-white/10 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {currentLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === link.path ? 'text-[#0ff] bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 py-4 flex flex-col gap-3 border-t border-white/10 mt-2">
              <Link to="/login" onClick={() => setIsOpen(false)}>
                <Button variant="outline" className="w-full border-white/10 text-gray-300 hover:text-white cursor-pointer hover:border-[#0ff]/50">Agency Portal</Button>
              </Link>
              <Link to="/login" onClick={() => setIsOpen(false)}>
                <Button variant="neon" className="w-full cursor-pointer">Student Portal</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
      </nav>
    </div>
  );
}
