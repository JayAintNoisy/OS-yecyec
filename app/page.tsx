"use client";
import Link from "next/link";
import Image from "next/image";
import React from 'react';

// Define the interface for a single project item
interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  link: string;
  image: string; 
  openInNewTab: boolean;
}


const PRIMARY_BG_START = "from-[#1a1e3a]"; 
const PRIMARY_BG_END = "to-[#0a0c20]";     
const TEXT_PRIMARY_COLOR = "text-white";
const TEXT_SECONDARY_COLOR = "text-gray-300";
const ACCENT_BLUE = "text-[#3b82f6]"; 
const ACCENT_RED = "text-[#E73C58]"; 
const BUTTON_PRIMARY_BG = "bg-[#3b82f6]"; 
const BUTTON_PRIMARY_HOVER = "hover:bg-[#2563eb]"; 
const BUTTON_SECONDARY_BORDER = "border-gray-500";
const BUTTON_SECONDARY_HOVER_BORDER = "hover:border-[#3b82f6]";
const BUTTON_SECONDARY_HOVER_TEXT = "hover:text-[#3b82f6]";
const NAME = "JAYMAR YECYEC"; 

export default function Home(): React.JSX.Element {
  const portfolioItems: PortfolioItem[] = [
    {
      id: 2,
      title: "FCFS Scheduler Simulator",
      description:
        "A simulator for the First-Come, First-Served (FCFS) CPU scheduling algorithm, visualizing process execution.",
      link: "/projects/fcfs",
      image: "/7-evelyn.png", 
      openInNewTab: true,
    },
    {
      id: 3,
      title: "Botchokoy E-Commerce Shop",
      description:
        "A simple e-commerce site mock-up featuring product browsing, search, cart, and secure checkout process.",
      link: "https://botchokoy.vercel.app/",
      image: "/7-evelyn.png", 
      openInNewTab: true,
    },
  ];

  const heroImage = "/yecyec.jpg"; 

  return (
    <main className={`min-h-screen ${TEXT_PRIMARY_COLOR} font-sans bg-gradient-to-br ${PRIMARY_BG_START} ${PRIMARY_BG_END}`}>
      
      {/* Top Bar / Navigation */}
      <nav className="flex items-center justify-between py-6 px-4 md:px-16 max-w-7xl mx-auto relative z-20">
        <div className="flex items-center">
          <span className="font-extrabold text-2xl tracking-wider">
            {/* UPDATED Name in Logo */}
            {'</'}JAYMAR{'>'}
          </span>
        </div>
        <div className="flex space-x-8 items-center">
          {/* UPDATED Navbar Links */}
          <Link href="#" className={`text-sm font-medium ${TEXT_SECONDARY_COLOR} hover:${ACCENT_BLUE} transition-colors hidden md:block`}>
            Home
          </Link>
          <Link href="#about" className={`text-sm font-medium ${TEXT_SECONDARY_COLOR} hover:${ACCENT_BLUE} transition-colors hidden md:block`}>
            About
          </Link>
          <Link href="#portfolio" className={`text-sm font-medium ${TEXT_SECONDARY_COLOR} hover:${ACCENT_BLUE} transition-colors hidden md:block`}>
            Projects
          </Link>
          <Link href="#contact" className={`text-sm font-medium ${TEXT_SECONDARY_COLOR} hover:${ACCENT_BLUE} transition-colors hidden md:block`}>
            Contact
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-4 md:p-16 relative">
        
        {/* Social Sidebar (Ben Parker Style - "FOLLOW ME ON") */}
        <div className="hidden lg:flex fixed right-0 top-1/2 transform -translate-y-1/2 w-20 flex-col items-center space-y-4 text-white/70 z-20 -mr-8"> 
            <span className="transform rotate-90 text-xs tracking-widest uppercase mb-10 font-medium opacity-70">Follow me on</span>
            
            <a href="https://github.com/joelsardan" target="_blank" rel="noopener noreferrer" className={`text-lg opacity-70 hover:opacity-100 ${ACCENT_BLUE} transition-opacity`}>
                &#9733; {/* Star icon placeholder */}
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`text-lg opacity-70 hover:opacity-100 ${ACCENT_BLUE} transition-opacity`}>
                &#9679; {/* Circle icon placeholder */}
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={`text-lg opacity-70 hover:opacity-100 ${ACCENT_BLUE} transition-opacity`}>
                &#9632; {/* Square icon placeholder */}
            </a>
            <a href="mailto:joelsardan@gmail.com" className={`text-lg opacity-70 hover:opacity-100 ${ACCENT_BLUE} transition-opacity`}>
                &#9993; {/* Envelope icon placeholder */}
            </a>
            
            <div className={`h-16 w-0.5 bg-gray-600`} /> 
        </div>


        {/* Hero Section (Ben Parker Layout) */}
        <section className="py-20 flex flex-col lg:flex-row items-center justify-between relative z-10">
          
          {/* Text Content (Left Side) */}
          <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0 pr-0 lg:pr-10">
            <p className={`text-lg md:text-xl font-light ${ACCENT_BLUE} mb-2`}>Welcome to my portfolio!</p>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4">
              Hello, my <br /><span className="text-white">name's Jaymar.</span> {/* UPDATED Name in Hero */}
            </h1>
            <p className={`${TEXT_SECONDARY_COLOR} text-lg mb-8 max-w-lg lg:max-w-none mx-auto lg:mx-0`}>
              I'm a web developer from the Philippines. <br />Currently learning Next.js and Tailwind CSS.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center lg:justify-start">
              {/* BUTTON 1: Download CV (Filled Blue) */}
              <a href="/jaymar-resume.pdf" download // Updated file name placeholder
                className={`flex items-center justify-center ${BUTTON_PRIMARY_BG} ${TEXT_PRIMARY_COLOR} font-medium px-8 py-3 rounded-md ${BUTTON_PRIMARY_HOVER} transition-colors shadow-lg`}>
                Download CV
              </a>
              {/* BUTTON 2: See my work (Bordered, Arrow) */}
              <Link href="#portfolio" 
                className={`flex items-center justify-center border ${BUTTON_SECONDARY_BORDER} ${TEXT_SECONDARY_COLOR} font-medium px-8 py-3 rounded-md ${BUTTON_SECONDARY_HOVER_BORDER} ${BUTTON_SECONDARY_HOVER_TEXT} transition-colors`}>
                See my work <span className="ml-2">&rarr;</span>
              </Link>
            </div>
            {/* Scroll down indicator */}
            <div className="mt-20 flex items-center justify-center lg:justify-start space-x-2 text-white/50">
                <span className="text-xl">0</span>
                <span className="text-sm">Scroll down</span>
            </div>
          </div>

          {/* Image/Illustration (Right Side - Ben Parker Style) */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end relative h-[450px] w-full">
            {/* Abstract floating elements */}
            <div className="absolute top-10 -left-8 w-24 h-24 bg-blue-500/30 rounded-full blur-3xl opacity-50 animate-blob mix-blend-screen" style={{ animationDelay: '-2s' }}></div>
            <div className="absolute bottom-5 -right-10 w-32 h-32 bg-purple-500/30 rounded-full blur-3xl opacity-50 animate-blob animation-delay-4000 mix-blend-screen" style={{ animationDelay: '-4s' }}></div>
            <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-blue-400/30 rounded-xl transform rotate-45 blur-2xl opacity-50 animate-blob mix-blend-screen" style={{ animationDelay: '-6s' }}></div>
            
            {/* Oval cutout for the image */}
            <div className="relative w-full max-w-[400px] h-full overflow-hidden rounded-full before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-tr before:from-transparent before:via-blue-800/20 before:to-purple-800/20 before:rounded-full z-10">
                <Image
                    src={heroImage}
                    alt="Jaymar Yecyec Portrait"
                    layout="fill"
                    objectFit="cover"
                    objectPosition="center top"
                    className="z-0"
                    priority
                />
            </div>

            {/* Floating abstract 3D elements */}
            <div className="absolute top-10 right-0 w-16 h-16 bg-blue-400/70 rounded-md transform rotate-45 z-10" style={{ boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}></div>
            <div className="absolute bottom-10 left-0 w-20 h-20 bg-purple-600/70 rounded-full z-10" style={{ boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)' }}></div>
          </div>
        </section>

        {/* Updated Divider Style */}
        <div className="relative my-20">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-700"></div>
            </div>
        </div>

        {/* ABOUT ME Section */}
        <section id="about" className="my-20 flex flex-col items-start text-center lg:text-left"> 
            <div className="w-full">
                <p className="text-sm tracking-widest ${TEXT_SECONDARY_COLOR} mb-2 font-medium">ABOUT ME</p>
                <h3 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                    I AM AVAILABLE FOR <span className={ACCENT_BLUE}>WEB DEV PROJECTS</span>
                </h3>
                <p className={`${TEXT_SECONDARY_COLOR} text-lg leading-relaxed mb-6 max-w-4xl mx-auto lg:mx-0`}>
                    I'm Jaymar Yecyec, a dedicated Web Developer specializing in creating immersive and highly functional digital experiences. My core focus is on Front-end Development, where I utilize modern frameworks like React and Next.js to build fast, scalable, and responsive user interfaces that delight users. Beyond just coding, I possess a strong foundation in UI/UX design principles, ensuring every project I undertake is not only technically sound but also aesthetically pleasing and highly intuitive.
                </p>
            </div>
        </section>

        {/* Updated Divider Style */}
        <div className="relative my-20">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-700"></div>
            </div>
        </div>

        {/* Portfolio Section (Dark Card Style - Image removed) */}
        <section id="portfolio" className="my-20">
          <div className="mb-12 text-center lg:text-left">
            <p className="text-sm tracking-widest ${TEXT_SECONDARY_COLOR} mb-2 font-medium">MY WORK</p>
            <h3 className="text-4xl md:text-5xl font-extrabold">RECENT PROJECTS</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {portfolioItems.map((project) => (
              <div
                key={project.id}
                // Removed transform hover effect to focus on content
                className={`bg-[#182343] rounded-lg shadow-xl border border-gray-700/50 hover:border-[#3b82f6] transition-all duration-300`}
              >
                {/* PROJECT IMAGE REMOVED: Replaced with a simple header/badge */}
                <div className="p-6">
                  <span className={`text-xs tracking-widest ${ACCENT_BLUE} mb-1 block uppercase font-semibold`}>
                    Website Development
                  </span>
                  <h4 className="text-2xl font-bold mb-3 ${TEXT_PRIMARY_COLOR}">{project.title}</h4>
                  <p className="text-sm ${TEXT_SECONDARY_COLOR} mb-4">
                    {project.description}
                  </p>
                  <Link
                    href={project.link}
                    className={`text-md font-semibold ${ACCENT_BLUE} hover:${ACCENT_RED} transition-colors flex items-center`}
                    target={project.openInNewTab ? "_blank" : "_self"}
                    rel={project.openInNewTab ? "noopener noreferrer" : ""}
                  >
                    View Project <span className="ml-2 text-lg leading-none">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Updated Divider Style */}
        <div className="relative my-20">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-700"></div>
            </div>
        </div>

        {/* Contact Section */}
        <section
          id="contact"
          className={`my-20 p-8 md:p-12 bg-[#182343] rounded-lg border border-gray-700/50 text-center`}
        >
            <h3 className="text-4xl md:text-5xl font-extrabold mb-4">
                Let's get in touch.
            </h3>
            <p className={`${TEXT_SECONDARY_COLOR} text-lg mb-8 max-w-2xl mx-auto`}>
                I'm currently open for new opportunities and collaborations. Feel free to send me a message!
            </p>
            
            <form className="max-w-2xl mx-auto space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                        type="text"
                        placeholder="Your Name"
                        className={`w-full p-4 ${PRIMARY_BG_START.replace('from-', 'bg-')} border border-gray-700 rounded-md placeholder-${TEXT_SECONDARY_COLOR}/70 focus:border-[#3b82f6] focus:ring-0 outline-none transition-colors text-white`}
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                        className={`w-full p-4 ${PRIMARY_BG_START.replace('from-', 'bg-')} border border-gray-700 rounded-md placeholder-${TEXT_SECONDARY_COLOR}/70 focus:border-[#3b82f6] focus:ring-0 outline-none transition-colors text-white`}
                    />
                </div>
                <input
                    type="text"
                    placeholder="Subject"
                    className={`w-full p-4 ${PRIMARY_BG_START.replace('from-', 'bg-')} border border-gray-700 rounded-md placeholder-${TEXT_SECONDARY_COLOR}/70 focus:border-[#3b82f6] focus:ring-0 outline-none transition-colors text-white`}
                />
                <textarea
                    placeholder="Your Message"
                    rows={6}
                    className={`w-full p-4 ${PRIMARY_BG_START.replace('from-', 'bg-')} border border-gray-700 rounded-md placeholder-${TEXT_SECONDARY_COLOR}/70 focus:border-[#3b82f6] focus:ring-0 outline-none transition-colors text-white`}
                />
                <button
                    type="submit"
                    className={`w-full ${BUTTON_PRIMARY_BG} ${TEXT_PRIMARY_COLOR} font-semibold px-8 py-4 text-lg rounded-md ${BUTTON_PRIMARY_HOVER} transition-colors shadow-lg`}
                >
                    Send Message
                </button>
            </form>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-sm ${TEXT_SECONDARY_COLOR}">
        <p>
          &copy; {new Date().getFullYear()} **{NAME}**. All rights
          reserved.
        </p>
      </footer>
    </main>
  );
}