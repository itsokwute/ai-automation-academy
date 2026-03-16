import { Helmet } from 'react-helmet-async';
import { Mail, MessageSquare, MapPin, Send } from 'lucide-react';
import { Button } from '../components/Button';

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#050505] pt-12 pb-24">
      <Helmet>
        <title>Contact Us | AI Automation Agency</title>
        <meta name="description" content="Get in touch with the AI Automation Agency." />
      </Helmet>

      <section className="py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
              Get in <span className="text-[#0ff]">Touch</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Ready to deploy an autonomous workforce or master the agentic era? Our lead engineers are standing by.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="glass-card p-8 border border-white/10 flex items-start gap-4">
                <div className="p-3 bg-[#0ff]/10 rounded-lg">
                  <Mail className="w-6 h-6 text-[#0ff]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                  <p className="text-gray-400">For general inquiries and support.</p>
                  <a href="mailto:contact@aiautomation.academy" className="text-[#0ea5e9] hover:text-[#0ff] transition-colors mt-2 inline-block">contact@aiautomation.academy</a>
                </div>
              </div>

              <div className="glass-card p-8 border border-white/10 flex items-start gap-4">
                <div className="p-3 bg-[#0ff]/10 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-[#0ff]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Strategy Call</h3>
                  <p className="text-gray-400">Book a technical audit for your agency operations.</p>
                  <a href="/agency" className="text-[#0ea5e9] hover:text-[#0ff] transition-colors mt-2 inline-block">Request System Audit →</a>
                </div>
              </div>

              <div className="glass-card p-8 border border-white/10 flex items-start gap-4">
                <div className="p-3 bg-[#0ff]/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-[#0ff]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Headquarters</h3>
                  <p className="text-gray-400">Silicon Valley, CA (Operating Globally, 100% Remote Architecture)</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0ff] transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Work Email</label>
                  <input type="email" id="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0ff] transition-colors" placeholder="john@company.com" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                  <select id="subject" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0ff] transition-colors">
                    <option>Agency Services (Voice Agents / RAG)</option>
                    <option>Academy Enrollment</option>
                    <option>Press / Media</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea id="message" rows={5} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0ff] transition-colors" placeholder="How can we help you scale?"></textarea>
                </div>
                <Button variant="neon" className="w-full flex justify-center items-center">
                  Initialize Transmission <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
