import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Check, X as CloseIcon, ShieldCheck, CreditCard } from 'lucide-react';
import { Button } from '../components/Button';

export default function Pricing() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [price, setPrice] = useState('');

  const plans = [
    {
      name: "Starter",
      price: "$49",
      period: "/mo",
      description: "Perfect for beginners exploring automation.",
      features: ["Self-paced course access", "Community forum access", "Basic Discord support", "Foundational AI templates"],
      cta: "Join Now",
      popular: false
    },
    {
      name: "Professional",
      price: "$199",
      period: "/mo",
      description: "For builders ready to master agentic workflows.",
      features: ["Everything in Starter", "Live weekly workshops", "Official Certification", "Premium n8n & Make templates", "Priority support"],
      cta: "Join Now",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Scale AI across your entire organization.",
      features: ["Everything in Professional", "1-on-1 coaching sessions", "Custom implementation plan", "Dedicated Slack channel", "API architecture review"],
      cta: "Contact Us",
      popular: false
    }
  ];

  const handleCheckout = (planName: string, planPrice: string) => {
    if (planName === 'Enterprise') {
      window.location.assign("mailto:enterprise@aiautomation.academy");
      return;
    }
    setSelectedPlan(planName);
    setPrice(planPrice);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen relative">
      <Helmet>
        <title>Pricing & Enrollment | AI Automation Agency</title>
        <meta name="description" content="Invest in skills that replace subscriptions. Choose the plan that fits your ambition." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent <span className="text-[#0ff]">Pricing</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Invest in skills that replace subscriptions. Choose the plan that fits your ambition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div key={idx} className={`glass-card p-8 relative flex flex-col ${plan.popular ? 'border-[#0ff]/50 shadow-[0_0_30px_rgba(0,255,255,0.15)] transform md:-translate-y-4' : 'border-white/10'}`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#0ff] to-[#0ea5e9] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm h-10">{plan.description}</p>
              </div>
              
              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-5xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-xl text-gray-500 ml-1">{plan.period}</span>
                </div>
              </div>
              
              <div className="flex-grow mb-8">
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0ff] shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <Button 
                variant={plan.popular ? 'neon' : 'glass'} 
                className={`w-full ${plan.popular ? '' : 'hover:border-gray-400'}`}
                onClick={() => handleCheckout(plan.name, plan.price)}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative w-full max-w-md bg-[#0f0f11] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                <ShieldCheck className="h-6 w-6 text-[#0ff]" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">Secure Checkout</h2>
              <p className="text-gray-400 text-sm">You are subscribing to the <span className="text-white font-semibold">{selectedPlan}</span> plan.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 flex justify-between items-center">
              <span className="text-gray-300 font-medium">{selectedPlan}</span>
              <span className="text-xl font-bold text-white">{price}<span className="text-sm text-gray-500 font-normal">/mo</span></span>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Checkout simulation complete!'); setIsModalOpen(false); }}>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Email Address</label>
                <input type="email" required placeholder="you@example.com" className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-all" />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Card Information</label>
                <div className="relative">
                  <input type="text" required placeholder="0000 0000 0000 0000" className="w-full bg-[#050505] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-all" />
                  <CreditCard className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <input type="text" required placeholder="MM/YY" className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-all" />
                  <input type="text" required placeholder="CVC" className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-all" />
                </div>
              </div>
              
              <div className="pt-4">
                <Button variant="neon" className="w-full h-12 text-lg">
                  Subscribe {price}
                </Button>
                <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Payments are secure and encrypted.
                </p>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
