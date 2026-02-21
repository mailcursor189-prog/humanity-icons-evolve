import React from 'react';
import { Rocket, Twitter, Github, Linkedin, Mail } from 'lucide-react';
import { toast } from 'sonner';

const Footer = () => {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome to the evolution! You've been subscribed.");
  };

  return (
    <footer id="contact" className="pt-24 pb-12 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <Rocket className="text-black w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter">EPOCHS</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8">
              A global initiative dedicated to documenting human progress and engineering the future of our species.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10">
            <h3 className="text-xl font-bold mb-2">Manifesto Updates</h3>
            <p className="text-gray-400 text-sm mb-6">Get notified when new research or milestones are reached.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input 
                type="email" 
                required
                placeholder="Enter your email" 
                className="flex-1 bg-black border border-white/10 rounded-full px-6 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button className="px-6 py-3 bg-white text-black font-bold rounded-full text-sm hover:bg-amber-500 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-gray-500 text-xs font-bold tracking-widest uppercase">
          <p>© 2024 EPOCHS INITIATIVE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Ethical Guidelines</a>
            <a href="#" className="hover:text-white transition-colors">Whitepaper</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;