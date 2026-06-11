import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 relative overflow-hidden pt-24 pb-12 border-t border-slate-900">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-950/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-900/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20 text-slate-300">
          
          {/* Logo & Intro */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6 group">
              <div className="relative w-48 h-24 sm:w-64 sm:h-32 overflow-hidden transform group-hover:scale-105 transition-transform duration-300">
                <Image 
                  src="https://i.ibb.co/jkQNDfCs/4.png" 
                  alt="Good Shepherd Logo" 
                  fill 
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed font-light text-slate-400 mb-6">
              <strong className="font-medium text-slate-300">Building the future together with Care & Compassion.</strong><br />
              A Christian foundation serving underprivileged children in Eastern Sri Lanka.
            </p>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="text-white font-display font-medium text-lg mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm font-light">
              <li>
                <a href="mailto:Collegegoodshepherd@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Mail className="w-4 h-4 text-slate-500 group-hover:text-red-500" />
                  Collegegoodshepherd@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+4795139300" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Phone className="w-4 h-4 text-slate-500 group-hover:text-red-500" />
                  +47 951 39 300
                </a>
              </li>
              <li>
                <a href="tel:+4795881223" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Phone className="w-4 h-4 text-slate-500 group-hover:text-red-500" />
                  +47 958 81 223
                </a>
              </li>
            </ul>
          </div>

          {/* Where to Find Us */}
          <div>
            <h4 className="text-white font-display font-medium text-lg mb-6">Where to Find Us</h4>
            <div className="flex items-start gap-3 text-sm font-light">
              <MapPin className="w-4 h-4 text-slate-500 mt-1 shrink-0" />
              <address className="not-italic text-slate-400 leading-relaxed">
                <span className="text-slate-300 font-medium block">Good Shepherd Sri Lanka</span>
                Stålfjæra 20<br />
                0975 Oslo<br />
                Norway
              </address>
            </div>
          </div>

          {/* Transparency */}
          <div>
            <h4 className="text-white font-display font-medium text-lg mb-6">Transparency</h4>
            <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-red-900/50 transition-colors">
              <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
              <p className="text-sm font-light text-slate-300 leading-relaxed">
                Norwegian-registered foundation with full financial transparency.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6 text-sm font-light text-slate-500">
          <p>© 2026 Good Shepherd Lanka. All rights reserved.</p>
          <div className="flex gap-6 flex-wrap justify-center">
            <Link href="/privacy-policy" className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-4 tracking-wide">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-4 tracking-wide">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
