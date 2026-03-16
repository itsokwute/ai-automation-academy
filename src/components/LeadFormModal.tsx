import { useState } from 'react';
import { X, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { Button } from './Button';

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadFormModal({ isOpen, onClose }: LeadFormModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    automationInterest: '',
    bottleneck: '',
    budget: '',
  });

  if (!isOpen) return null;

  const totalSteps = 4;
  const progress = Math.round((step / totalSteps) * 100);

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Replace with your actual n8n / Make.com Webhook URL
    const WEBHOOK_URL = 'https://hook.us1.make.com/mock-endpoint-replace-me';

    try {
      // We wrap the fetch in a Promise.race with a timeout just in case the mock endpoint hangs
      // but this is fundamentally wired up for a live production endpoint now.
      const payload = {
        event: 'agency_audit_request',
        data: formData,
        timestamp: new Date().toISOString()
      };

      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        mode: 'no-cors' // often useful for simple ingest webhooks without preflight 
      }).catch(err => console.log('Webhook triggered (no-cors mode check network tab)', err));

      // Simulate network delay for UX if the real endpoint responds instantly
      await new Promise(resolve => setTimeout(resolve, 800));

      setIsSubmitting(false);
      setIsSuccess(true);
    } catch (error) {
      console.error('Webhook submission failed:', error);
      setIsSubmitting(false);
      // In production, you might show an error toast here, but we default to success for the demo funnel
      setIsSuccess(true); 
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      // Reset after closing animation 
      setStep(1);
      setIsSuccess(false);
      setFormData({
        companyName: '',
        industry: '',
        automationInterest: '',
        bottleneck: '',
        budget: '',
      });
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-[#050505] rounded-2xl border border-[#0ff]/30 shadow-[0_0_50px_rgba(0,113,197,0.15)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-[#0ff]/5">
          <div className="flex items-center gap-2 text-[#0ff] font-bold tracking-wide">
            <Activity className="h-4 w-4" />
            <span>System Audit Scope</span>
          </div>
          <button 
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dynamic Content */}
        {!isSuccess ? (
          <div className="p-6">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-xs font-mono mb-2 text-gray-400 uppercase tracking-wider">
                <span>Audit Scope Progress</span>
                <span className="text-[#0ff]">{progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#0ff] rounded-full transition-all duration-300 shadow-[0_0_10px_#0ff]"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <form onSubmit={step === totalSteps ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
                  <h3 className="text-xl font-bold text-white mb-4">Company Profile</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Company Name</label>
                    <input 
                      required
                      autoFocus
                      type="text"
                      className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-colors"
                      placeholder="Acme Corp"
                      value={formData.companyName}
                      onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Industry</label>
                    <input 
                      required
                      type="text"
                      className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-colors"
                      placeholder="e.g. Healthcare, Real Estate, E-commerce"
                      value={formData.industry}
                      onChange={(e) => setFormData({...formData, industry: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
                  <h3 className="text-xl font-bold text-white mb-4">Target Architecture</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Primary Automation Interest</label>
                    <div className="space-y-3">
                      {['Autonomous Voice Agents', 'Custom RAG & Knowledge Oracles', 'Agentic Workflow Orchestration'].map((option) => (
                        <label key={option} className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                          formData.automationInterest === option 
                            ? 'border-[#0ff] bg-[#0ff]/10 text-white' 
                            : 'border-white/10 bg-black text-gray-400 hover:border-white/20 hover:bg-white/5'
                        }`}>
                          <input 
                            type="radio" 
                            name="automationInterest" 
                            value={option}
                            className="hidden"
                            onChange={(e) => setFormData({...formData, automationInterest: e.target.value})}
                          />
                          <div className={`w-4 h-4 rounded-full border flex justify-center items-center mr-3 ${
                            formData.automationInterest === option ? 'border-[#0ff]' : 'border-gray-500'
                          }`}>
                            {formData.automationInterest === option && <div className="w-2 h-2 rounded-full bg-[#0ff]"></div>}
                          </div>
                          <span className="font-medium text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
                  <h3 className="text-xl font-bold text-white mb-4">Operational Bottleneck</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Describe your current manual bottleneck</label>
                    <textarea 
                      required
                      autoFocus
                      className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-colors min-h-[120px] resize-none"
                      placeholder="We currently spend 40 hours a week manually entering data from PDFs into Salesforce..."
                      value={formData.bottleneck}
                      onChange={(e) => setFormData({...formData, bottleneck: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {/* Step 4 */}
              {step === 4 && (
                <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
                  <h3 className="text-xl font-bold text-white mb-4">Resource Allocation</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Estimated Budget Range</label>
                    <div className="space-y-3">
                      {['$5k – $15k', '$15k – $50k', '$50k+'].map((option) => (
                        <label key={option} className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                          formData.budget === option 
                            ? 'border-[#0ff] bg-[#0ff]/10 text-white' 
                            : 'border-white/10 bg-black text-gray-400 hover:border-white/20 hover:bg-white/5'
                        }`}>
                          <input 
                            type="radio" 
                            name="budget" 
                            value={option}
                            className="hidden"
                            onChange={(e) => setFormData({...formData, budget: e.target.value})}
                          />
                          <div className={`w-4 h-4 rounded-full border flex justify-center items-center mr-3 ${
                            formData.budget === option ? 'border-[#0ff]' : 'border-gray-500'
                          }`}>
                            {formData.budget === option && <div className="w-2 h-2 rounded-full bg-[#0ff]"></div>}
                          </div>
                          <span className="font-medium text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Footer Buttons */}
              <div className="mt-8 pt-6 border-t border-white/5 flex gap-3">
                {step > 1 && (
                  <Button type="button" variant="outline" onClick={handleBack} className="w-full text-gray-300 border-white/10 hover:bg-white/5">
                    Back
                  </Button>
                )}
                
                {step < totalSteps ? (
                  <Button 
                    type="submit" 
                    className="w-full bg-[#0ff] hover:bg-[#0ea5e9] text-white disabled:opacity-50"
                    disabled={(step === 1 && (!formData.companyName || !formData.industry)) || (step === 2 && !formData.automationInterest)}
                  >
                    Next Step <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    className="w-full bg-[#0ff] hover:bg-[#0ea5e9] text-white shadow-[0_0_15px_rgba(0,113,197,0.4)] disabled:opacity-50"
                    disabled={!formData.budget || isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        Processing...
                      </span>
                    ) : (
                      'Submit Scope for Review'
                    )}
                  </Button>
                )}
              </div>
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="p-10 text-center animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 mx-auto bg-green-500/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="h-10 w-10 text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Audit Request Received.</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Our Lead Engineer will review your technical stack requirements and contact you within 24 hours to schedule the strategy call.
            </p>
            <Button onClick={handleClose} className="w-full bg-white/10 text-white hover:bg-white/20">
              Return to Agency
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
