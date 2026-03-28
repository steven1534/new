import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0A1628] border-t border-[#C9A961]/30 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-black text-white tracking-tight mb-2">
              ELITE BASEBALL
            </h3>
            <p className="text-gray-400">
              Developing tomorrow's champions today
            </p>
          </div>

          <nav className="flex gap-6">
            <a
              href="/training"
              className="text-gray-300 hover:text-[#C9A961] transition-colors"
            >
              Training
            </a>
            <a
              href="/about"
              className="text-gray-300 hover:text-[#C9A961] transition-colors"
            >
              About
            </a>
            <a
              href="/contact"
              className="text-gray-300 hover:text-[#C9A961] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Elite Baseball. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
