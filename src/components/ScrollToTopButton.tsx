import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to top smooth
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-50 p-3 bg-[#020202]/80 backdrop-blur-md border border-[#0ff]/30 text-[#0ff] rounded-full shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:bg-[#0ff]/10 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5 group-hover:animate-pulse" />
        </button>
      )}
    </>
  );
}
