import React, { useState } from 'react';
import { ArrowDown, Download, MapPin, X, GraduationCap, Briefcase, Award, Check, Sparkles, BookOpen, Languages } from 'lucide-react';

export default function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleScrollToProjects = () => {
    const targetElement = document.querySelector('#projects');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadResume = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadSuccess(true);
      
      // Simulate real file download trigger
      const link = document.createElement('a');
      link.href = '#';
      link.setAttribute('download', 'Dushant_Resume.pdf');
      
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3000);
    }, 1800);
  };

  return (
    <section id="home" className="min-h-[85vh] flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 pt-28 pb-16">
      {/* Hero Text */}
      <div className="lg:w-3/5 flex flex-col gap-6 md:gap-8 text-left">
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.05] uppercase">
          Building Software <br className="hidden sm:inline" />
          that Solves <br className="hidden sm:inline" />
          <span className="text-gradient">Real-World</span> <br />
          Problems.
        </h1>
        
        <p className="font-sans text-base md:text-lg text-text-secondary max-w-2xl leading-relaxed">
          I'm a Computer Science Engineering student passionate about building modern web applications that solve real-world problems. I enjoy combining clean code, thoughtful design, and scalable architecture to create fast, intuitive, and impactful digital experiences.
        </p>

        <div className="flex flex-wrap gap-4 mt-2">
          <button
            onClick={handleScrollToProjects}
            className="bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold text-sm hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer shadow-[0_4px_20px_rgba(173,198,255,0.25)] hover:shadow-[0_4px_30px_rgba(173,198,255,0.4)]"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
          
          <button
            onClick={() => setIsResumeOpen(true)}
            className="glass-panel text-white hover:bg-white/5 px-8 py-4 rounded-xl font-semibold text-sm transition-colors active:scale-[0.98]"
          >
            Download Resume
          </button>
        </div>
      </div>

      {/* Floating Profile Card */}
      <div className="lg:w-2/5 w-full max-w-md">
        <div className="glass-panel glass-panel-active rounded-[24px] p-6 md:p-8 flex flex-col gap-6 relative overflow-hidden group hover:border-white/15 transition-all duration-300">
          
          {/* About Me Header */}
          <div className="flex justify-center border-b border-white/10 pb-4">
            <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider text-center">
              About Me
            </h3>
          </div>

          {/* Info Content */}
          <div className="flex flex-col gap-5 text-left">
            {/* Education & Location */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-text-secondary hover:text-white transition-colors duration-200">
                <GraduationCap className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm font-medium">B.Tech in Computer Science Engineering</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary hover:text-white transition-colors duration-200">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm font-medium">Based in Nagpur, Maharashtra</span>
              </div>
            </div>

            <div className="h-[1px] bg-white/5"></div>

            {/* Seeking */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5 text-primary" /> Seeking
              </span>
              <span className="text-sm font-medium text-white">
                Software Development Internship
              </span>
            </div>

            <div className="h-[1px] bg-white/5"></div>

            {/* Areas of Interest */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-primary" /> Areas of Interest
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  'Full Stack Development',
                  'UI/UX Design',
                  'Open Source Development',
                  'Artificial Intelligence'
                ].map((item) => (
                  <span key={item} className="px-2.5 py-1 bg-white/5 hover:bg-white/10 transition-colors rounded-md text-xs text-on-surface-variant border border-white/5 font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-[1px] bg-white/5"></div>

            {/* Tech Stack Currently Learning */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-primary" /> Tech Stack Currently Learning
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  'React.js',
                  'Node.js',
                  'MongoDB',
                  'Express.js'
                ].map((item) => (
                  <span key={item} className="px-2.5 py-1 bg-primary/10 hover:bg-primary/20 transition-colors rounded-md text-xs text-primary border border-primary/20 font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-[1px] bg-white/5"></div>

            {/* Languages */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <Languages className="w-3.5 h-3.5 text-primary" /> Languages
              </span>
              <span className="text-sm font-medium text-white">
                English • Hindi • Marathi
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Resume Modal */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-[#121317] border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-8 animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-[#151A22]">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                <span className="font-display font-bold text-lg text-white">Dushant's Professional Resume</span>
              </div>
              <button
                onClick={() => setIsResumeOpen(false)}
                className="text-text-secondary hover:text-white p-1 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Resume content */}
            <div className="p-6 md:p-8 max-h-[70vh] overflow-y-auto flex flex-col gap-6 text-left">
              {/* Header / Contact Info */}
              <div className="border-b border-white/5 pb-6 flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <h3 className="font-display text-3xl font-bold text-white">Dushant</h3>
                  <p className="text-primary font-medium text-sm mt-1">Computer Science Engineering Student</p>
                </div>
                <div className="text-sm text-text-secondary flex flex-col gap-1 md:text-right">
                  <p>Nagpur, Maharashtra, India</p>
                  <p>hello@example.com</p>
                  <p>github.com/dushant</p>
                </div>
              </div>

              {/* Grid sections */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left col */}
                <div className="flex flex-col gap-6">
                  {/* Education */}
                  <div className="flex flex-col gap-3">
                    <h4 className="font-display text-base font-bold text-white flex items-center gap-2 uppercase tracking-wider text-primary">
                      <GraduationCap className="w-4 h-4" /> Education
                    </h4>
                    <div className="border-l-2 border-primary/20 pl-4 py-1 flex flex-col gap-1">
                      <span className="text-xs text-primary font-semibold">2022 - 2026 (Expected)</span>
                      <span className="text-sm font-bold text-white">B.Tech in Computer Science Engineering</span>
                      <span className="text-xs text-text-secondary">RTMNU Nagpur University</span>
                      <span className="text-xs text-text-secondary font-medium">CGPA: 8.7 / 10.0</span>
                    </div>
                  </div>

                  {/* Core Strengths / Focus */}
                  <div className="flex flex-col gap-3">
                    <h4 className="font-display text-base font-bold text-white flex items-center gap-2 uppercase tracking-wider text-primary">
                      <Award className="w-4 h-4" /> Areas of Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {['Full-Stack Development', 'UI/UX Design', 'Cloud Applications', 'Database Systems', 'Responsive Architectures', 'Agile Methodologies', 'API Development'].map((strength) => (
                        <span key={strength} className="px-2.5 py-1 bg-white/5 rounded-md text-xs text-on-surface-variant border border-white/5 font-medium">
                          {strength}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right col */}
                <div className="flex flex-col gap-6">
                  {/* Technical Projects */}
                  <div className="flex flex-col gap-3">
                    <h4 className="font-display text-base font-bold text-white flex items-center gap-2 uppercase tracking-wider text-primary">
                      <Briefcase className="w-4 h-4" /> Featured Projects
                    </h4>
                    <div className="flex flex-col gap-4 border-l-2 border-primary/20 pl-4 py-1">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-white">Expense Tracker</span>
                        <span className="text-xs text-text-secondary">Fully analyzed expense management platform integrated with Firebase.</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-white">AarogyaLekha</span>
                        <span className="text-xs text-text-secondary">Healthcare record platform with end-to-end patient security and Firebase DB.</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-white">ResumeOne</span>
                        <span className="text-xs text-text-secondary">PDF-rendering Markdown-powered clean online CV constructor.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills summary block */}
              <div className="border-t border-white/5 pt-6 flex flex-col gap-3">
                <h4 className="font-display text-base font-bold text-white uppercase tracking-wider text-primary">Technical Toolkit</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <span className="text-xs font-bold text-white block mb-1.5">Languages</span>
                    <span className="text-xs text-text-secondary">Java, Python, C, C++, JavaScript</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block mb-1.5">Frontend</span>
                    <span className="text-xs text-text-secondary">React, HTML5, CSS3, Tailwind CSS</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block mb-1.5">Backend & DB</span>
                    <span className="text-xs text-text-secondary">Firebase Services, Firestore DB, Auth</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block mb-1.5">Tools & Design</span>
                    <span className="text-xs text-text-secondary">Figma, Git, GitHub, VS Code</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer / Actions */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/10 bg-[#151A22]">
              <button
                onClick={() => setIsResumeOpen(false)}
                className="px-4 py-2 text-sm text-text-secondary hover:text-white rounded-lg transition-colors"
              >
                Close
              </button>
              
              <button
                onClick={handleDownloadResume}
                disabled={isDownloading}
                className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all disabled:opacity-50"
              >
                {isDownloading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
                    <span>Generating PDF...</span>
                  </>
                ) : downloadSuccess ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download CV</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
