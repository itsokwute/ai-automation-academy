import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (hash) {
        const id = hash.replace('#', '');
        
        // Custom intercepts for the first row of courses to ensure the title remains visible
        if (id === 'no-code-automation' || id === 'ai-chatbots') {
          const header = document.getElementById('courses-top');
          if (header) {
            header.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }

        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      
      if (pathname === '/courses' && !hash) {
        const header = document.getElementById('courses-top');
        if (header) {
          header.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
    }, 10);

    return () => clearTimeout(timeoutId);
  }, [pathname, hash]);

  return null;
}
