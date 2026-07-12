import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, MapPin, Send, Check, Loader, AlertCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Auto-hide toast after 4 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const validateEmail = (emailStr: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Client-side Validation
    if (!name.trim()) {
      setToast({ message: 'Please enter your name.', type: 'error' });
      return;
    }
    if (!email.trim() || !validateEmail(email)) {
      setToast({ message: 'Please enter a valid email address.', type: 'error' });
      return;
    }
    if (!message.trim()) {
      setToast({ message: 'Please enter your message.', type: 'error' });
      return;
    }

    setStatus('sending');

    try {
      // 2. Save Form Data to Firebase Firestore
      await addDoc(collection(db, 'contacts'), {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        createdAt: serverTimestamp(),
      });

      // 3. Send Email Notification via EmailJS REST API
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('Email service configuration is missing.');
      }

      const emailjsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            time: new Date().toLocaleString(),
          },
        }),
      });

      if (!emailjsResponse.ok) {
        const errorText = await emailjsResponse.text();
        throw new Error(`Email delivery failed: ${errorText || emailjsResponse.statusText}`);
      }

      // 4. Success State Handling
      setToast({
        message: 'Thank you! Your message has been sent successfully.',
        type: 'success',
      });
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');

      // Reset button state back to idle after a short delay
      setTimeout(() => {
        setStatus('idle');
      }, 3000);

    } catch (error: any) {
      console.error('Contact Form Error:', error);
      setToast({
        message: error.message || 'Something went wrong. Please try again later.',
        type: 'error',
      });
      setStatus('idle');
    }
  };

  return (
    <section id="contact" className="py-16 border-t border-white/5">
      <div className="glass-panel rounded-3xl p-6 md:p-12 flex flex-col lg:flex-row gap-12 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-tertiary/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Left Side Details */}
        <div className="lg:w-1/2 flex flex-col gap-6 text-left relative z-10">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight uppercase text-gradient">
            Let's Build <br className="hidden sm:inline" />
            Something Great <br />
            Together.
          </h2>
          
          <p className="font-sans text-sm md:text-base text-text-secondary leading-relaxed max-w-md">
            I'm currently available for freelance work, internship opportunities, or college community collaboration. Drop a message to get in touch!
          </p>

          <div className="flex flex-col gap-4 mt-6">
            <a
              href="mailto:work.dushant@gmail.com"
              className="flex items-center gap-3.5 text-text-secondary hover:text-primary transition-all group w-fit"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                <Mail className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold">work.dushant@gmail.com</span>
            </a>
            
            <a
              href="https://www.linkedin.com/in/dushant-sewatkar/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 text-text-secondary hover:text-primary transition-all group w-fit"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                <Linkedin className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold">LinkedIn</span>
            </a>

            <a
              href="https://github.com/dushant2301"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 text-text-secondary hover:text-primary transition-all group w-fit"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                <Github className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold">GitHub</span>
            </a>

            <div className="flex items-center gap-3.5 text-text-secondary w-fit">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-semibold">Nagpur, Maharashtra, India</span>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="lg:w-1/2 relative z-10">
          <form onSubmit={handleSendMessage} className="flex flex-col gap-4 text-left">
            <div>
              <label className="block text-text-secondary text-xs font-bold uppercase tracking-wider mb-2" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full bg-[#343538]/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-[#343538]/50 transition-all placeholder:opacity-70"
                required
                disabled={status === 'sending'}
              />
            </div>

            <div>
              <label className="block text-text-secondary text-xs font-bold uppercase tracking-wider mb-2" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full bg-[#343538]/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-[#343538]/50 transition-all placeholder:opacity-70"
                required
                disabled={status === 'sending'}
              />
            </div>

            <div>
              <label className="block text-text-secondary text-xs font-bold uppercase tracking-wider mb-2" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project, internship opportunity, collaboration, or any questions you have..."
                className="w-full bg-[#343538]/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-[#343538]/50 transition-all h-32 resize-none placeholder:opacity-70"
                required
                disabled={status === 'sending'}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status === 'sending' || !name.trim() || !email.trim() || !message.trim()}
              className="bg-primary text-on-primary hover:bg-primary/95 transition-all duration-250 py-3.5 px-6 rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(173,198,255,0.25)] hover:shadow-[0_0_25px_rgba(173,198,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed mt-2 w-full"
            >
              {status === 'sending' ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : status === 'success' ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Message Sent Successfully!</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Modern custom toast notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border backdrop-blur-3xl animate-in slide-in-from-bottom-5 duration-300 max-w-sm ${
            toast.type === 'success'
              ? 'bg-[#12C55E]/10 border-[#12C55E]/20 text-[#12C55E]'
              : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
          }`}
        >
          {toast.type === 'success' ? (
            <Check className="w-5 h-5 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0" />
          )}
          <span className="text-xs font-semibold leading-relaxed">{toast.message}</span>
        </div>
      )}
    </section>
  );
}
