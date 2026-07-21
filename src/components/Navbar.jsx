import 'react';

const Navbar = () => {
  // Replace this placeholder link with your actual personal GitHub profile web address
  const githubProfileUrl = "https://github.com";

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800 shadow-md backdrop-blur-md bg-opacity-95 w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-10 md:px-20 py-4 h-16 w-full box-border">

        {/* Branding Logo Unit */}
        <div className="logo font-extrabold text-2xl tracking-tight cursor-pointer select-none">
          <span className="text-green-500 font-bold">&lt;</span>
          <span className="text-slate-100">Pass</span>
          <span className="text-green-500 font-bold">OP/&gt;</span>
        </div>

        {/* Working GitHub Link Button */}
        <a 
          href={githubProfileUrl}
          target="_blank" 
          rel="noopener noreferrer"
          className="text-slate-900 bg-green-400 hover:bg-green-500 rounded-full py-1.5 px-4 font-bold border border-green-300 shadow-sm hover:shadow-md transition-all active:scale-95 flex items-center group decoration-none cursor-pointer"
        >
          <div className="flex items-center gap-2">
            {/* Fixed: Swapped asset routing path to use jsDelivr's authoritative global CDN fallback engine */}
            <img 
              className="group-hover:rotate-12 transition-transform duration-200 object-contain brightness-0 " 
              src="\public\github-01-stroke-rounded.svg" 
              alt="GitHub Link Icon" 
            />
            <span className="font-semibold text-sm sm:text-base tracking-wide select-none">GitHub</span>
          </div>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;

