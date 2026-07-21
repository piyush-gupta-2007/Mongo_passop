import 'react';
import { FaGithub, FaLinkedin, FaCheckCircle } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // Visual Anchor: Uses deep slate pairing with a strict top accent line to seal the base container layout
    <footer className="bg-slate-900 text-slate-400 w-full mt-auto border-t border-slate-800 shadow-2xl backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-10 md:px-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        
        {/* Brand & Logo Layout */}
        <div className="flex items-center gap-2 select-none group">
          <FaCheckCircle className="text-green-500 text-lg shrink-0 group-hover:scale-110 transition-transform duration-200" />
          <span className="font-extrabold text-slate-100 tracking-tight text-sm sm:text-base">
            Pass<span className="text-green-500">OP</span> <span className="text-slate-500 font-normal">| Manager</span>
          </span>
        </div>

        {/* Dynamic Context Copyright Stamp */}
        <div className="text-xs sm:text-sm text-slate-500 font-medium order-3 sm:order-2 tracking-wide">
          &copy; {currentYear} <span className="text-slate-400 font-semibold">PassOP App</span>. All rights reserved.
        </div>

        {/* Social Link Badges Grid */}
        <div className="flex items-center gap-5 order-2 sm:order-3">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-green-400 hover:scale-110 active:scale-95 transition-all p-1.5 bg-slate-800/50 hover:bg-slate-800 rounded-full border border-slate-700/50 flex items-center justify-center shadow-inner"
            aria-label="GitHub Profile Link Reference Layout Asset"
          >
            <FaGithub size={18} />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-green-400 hover:scale-110 active:scale-95 transition-all p-1.5 bg-slate-800/50 hover:bg-slate-800 rounded-full border border-slate-700/50 flex items-center justify-center shadow-inner"
            aria-label="LinkedIn Profile Link Reference Layout Asset"
          >
            <FaLinkedin size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}
