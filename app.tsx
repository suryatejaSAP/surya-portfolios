import React from 'react';
import { LinkedInIcon, XIcon } from './components/Icons';

const App: React.FC = () => {
  // Replace with your actual data
  const portfolioData = {
    name: "Surya Teja",
    title: "Freelance SAP ABAP Professional",
    bio: [
        "A freelance SAP ABAP Professional with a knack for turning complex enterprise requirements into elegant, high-performance solutions. My playground? The world of RICEF objects, CDS Views, OData services, and RAP (Restful ABAP Programming)—where I thrive on building scalable, future-ready applications.",
        "🔍 Currently leveling up with advanced SAP topics like: AMDP & Native SQL for HANA optimization, BOPF and Fiori Elements integration, Event-driven architecture in RAP, Clean Core principles and Cloud-ready ABAP, and Advanced debugging and performance tuning.",
        "🧠 Whether you're a fellow developer hungry for hands-on insights, a recruiter scouting top-tier SAP talent, or a client seeking freelance expertise—this site is your go-to hub. I’ll be sharing real-world blogs, technical breakdowns, and project stories that go beyond the textbook.",
        "📢 Let’s connect! For collaborations, questions, or just a good ol’ SAP geek-out, reach me on LinkedIn and X (formerly Twitter). The journey’s just beginning—and I’d love to have you along for the ride.",
    ],
    imageUrl: "https://image2url.com/images/1759138558926-ed161195-1cb4-4c80-a90f-4df4ecaec2d1.jpg",
    linkedin: "https://www.linkedin.com/in/surya-teja-molacham-16kb350",
    twitter: "https://x.com/Suryatejarap",
  };

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center bg-slate-900 text-white p-4 overflow-hidden">
      {/* Background Geometric Shapes */}
      <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-96 h-96 lg:w-[40rem] lg:h-[40rem] border border-teal-500/10 rounded-full" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-96 h-96 lg:w-[40rem] lg:h-[40rem] border border-blue-500/10 rounded-full" />

      {/* Profile Card */}
      <div className="relative z-10 max-w-4xl w-full bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/30">
        <div className="flex flex-col md:flex-row items-center p-8 md:p-12 gap-8 md:gap-12">
          {/* Left Side: Image */}
          <div className="flex-shrink-0">
            <img
              src={portfolioData.imageUrl}
              alt="Profile"
              className="w-36 h-36 md:w-48 md:h-48 rounded-full object-cover border-4 border-teal-400 shadow-lg shadow-teal-500/20"
            />
          </div>

          {/* Right Side: Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-blue-400 pb-2">
              {portfolioData.name}
            </h1>
            <p className="text-lg text-slate-300 mt-1">{portfolioData.title}</p>
            <div className="mt-4 text-slate-400 max-w-prose space-y-4">
              {portfolioData.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-4">
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="group w-12 h-12 bg-slate-800/80 rounded-full flex items-center justify-center transition-all duration-300 border border-slate-700 hover:bg-teal-500 hover:border-teal-400 hover:scale-110"
              >
                <LinkedInIcon className="w-6 h-6 text-slate-300 group-hover:text-white transition-colors" />
              </a>
              <a
                href={portfolioData.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter) Profile"
                className="group w-12 h-12 bg-slate-800/80 rounded-full flex items-center justify-center transition-all duration-300 border border-slate-700 hover:bg-slate-200 hover:border-white hover:scale-110"
              >
                <XIcon className="w-6 h-6 text-slate-300 group-hover:text-black transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default App;