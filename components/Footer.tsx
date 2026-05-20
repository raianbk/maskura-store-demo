import React from 'react';
import Link from 'next/link';
import { 
  Truck, 
  Headphones, 
  ShieldCheck, 
  MapPin, 
  Mail, 
  Phone, 
  CreditCard 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const trustSignals = [
    {
      icon: <Truck className="w-8 h-8 text-red-600" />,
      title: 'Fastest Free Shipping',
      desc: 'Completely free delivery on all orders over UK',
    },
    {
      icon: <Headphones className="w-8 h-8 text-red-600" />,
      title: 'Customer Support 24x7',
      desc: 'Expert assistance whenever you need it',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-red-600" />,
      title: 'Secure Payments',
      desc: '100% encrypted safe transactions protocols',
    },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      
      {/* TRUST SIGNALS BANNER */}
      <div className="bg-slate-950 border-b border-slate-850 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustSignals.map((signal, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-900/50 transition-colors duration-200"
              >
                <div className="bg-red-50 p-3 rounded-xl">
                  {signal.icon}
                </div>
                <div>
                  <h4 className="text-white text-base font-bold mb-1">{signal.title}</h4>
                  <p className="text-slate-400 text-sm">{signal.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER DIRECTORY GRID */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* COLUMN 1: BRAND PROFILE */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-1 group">
              <span className="text-2xl font-black tracking-tight text-white">
                MASK<span className="text-red-600 group-hover:text-red-700 transition-colors">URA</span>
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Agile e-commerce provider of professional grade fitness equipment, high-efficacy wellness devices, modern home gadgets, and premium lifestyle goods. Engineered for results.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors duration-200" aria-label="Follow us on Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors duration-200" aria-label="Follow us on Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors duration-200" aria-label="Follow us on Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: CATEGORIES */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-3">
              Shop Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products?category=fitness" className="hover:text-white transition-colors">Fitness & Gym Gear</Link>
              </li>
              <li>
                <Link href="/products?category=wellness" className="hover:text-white transition-colors">Wellness & Recovery Devices</Link>
              </li>
              <li>
                <Link href="/products?category=gadgets" className="hover:text-white transition-colors">Smart Gadgets & Electronics</Link>
              </li>
              <li>
                <Link href="/products?tag=trending" className="hover:text-white transition-colors">Trending Now</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">All Catalog Products</Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: HELP & SUPPORT */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-3">
              Help & Support
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">Track Your Order</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Shipping Policies & Delivery times</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Returns & Refunds Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Frequently Asked Questions (FAQ)</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Terms of Service & Privacy Details</a>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: CONTACT & LOCATION */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider border-l-2 border-red-600 pl-3">
              Store Location
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>
                  71-75 Shelton Street, Covent Garden,<br />
                  London, WC2H 9JQ,<br />
                  United Kingdom
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a href="mailto:support@maskura.co.uk" className="hover:text-white transition-colors">
                  support@maskura.co.uk
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href="tel:+442071234567" className="hover:text-white transition-colors">
                  +44 (0) 20 7123 4567
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM METRICS BAR */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} MASKURA. All rights reserved. Registered in England & Wales.
          </p>
          <div className="flex items-center gap-2">
            {/* Visual Credit Card Pill Badges */}
            <span className="text-[10px] uppercase font-bold text-slate-600 tracking-wider mr-2">Secured via:</span>
            <div className="flex gap-1">
              {['Visa', 'Mastercard', 'AMEX', 'PayPal', 'ApplePay'].map((provider) => (
                <div 
                  key={provider} 
                  className="bg-slate-800 border border-slate-750 text-white rounded px-2 py-1 flex items-center justify-center gap-1 hover:border-slate-600 transition-colors"
                >
                  <CreditCard className="w-3 h-3 text-slate-400" />
                  <span className="text-[9px] font-bold tracking-tight">{provider}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
