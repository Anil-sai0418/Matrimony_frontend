import Image from "next/image";
import { ShieldCheck, Lock, HeartHandshake, MapPin, Share2, ThumbsUp, Heart } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-center">
        {/* Background Image Setup */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/sunset-bg.png" 
            alt="Beautiful Sunset" 
            fill 
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" /> {/* Dark overlay for readability */}
        </div>

        <FadeIn direction="up" className="relative z-10 max-w-3xl px-4 flex flex-col items-center mt-16">
          <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 shadow-sm">
            SoulBond Matrimony
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-4 drop-shadow-lg">
            Find Your Perfect <br />
            <span className="text-[#F3D381] italic font-serif">Life Partner</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl font-light drop-shadow-md">
            Trusted by millions. Meaningful connections await in a secure, exclusive community built for lifetime commitments.
          </p>
        </FadeIn>

        {/* Bottom Curve/Wave effect */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden z-10">
           <svg viewBox="0 0 1440 120" className="absolute bottom-0 w-full h-full preserve-3d" preserveAspectRatio="none">
             {/* Creating layers for the 3D-ish rolling hills effect */}
             <path d="M0,60 C320,120 420,-20 720,40 C1020,100 1120,-20 1440,40 L1440,120 L0,120 Z" fill="#1B3819" opacity="0.8" />
             <path d="M0,80 C280,0 480,120 720,80 C960,40 1160,120 1440,80 L1440,120 L0,120 Z" fill="#244B22" opacity="0.9"/>
             <path d="M0,100 C320,40 420,120 720,100 C1020,80 1120,120 1440,100 L1440,120 L0,120 Z" fill="#2B5929" />
           </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-[#FDFBF7]">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#C89B3C 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>
        
        <div className="container mx-auto px-6 relative z-10 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] text-center flex flex-col items-center h-full border border-gray-50 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center mb-6">
                  <ShieldCheck className="w-8 h-8 text-[#C89B3C]" />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">Verified Profiles</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Every profile undergoes a strict manual screening process to ensure authenticity.
                </p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] text-center flex flex-col items-center h-full border border-gray-50 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-6">
                  <Lock className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">Privacy Protected</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  You have total control over who can see your profile and contact details.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] text-center flex flex-col items-center h-full border border-gray-50 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-6">
                  <HeartHandshake className="w-8 h-8 text-orange-400" />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">Trusted Matches</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Connecting serious marriage seekers for over a decade with proven success.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Featured Profiles Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <FadeIn direction="up" className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">Featured Profiles</h2>
              <p className="text-gray-500">Our most active members looking for their soulbond.</p>
            </div>
            <Link href="#" className="hidden sm:flex text-[#C89B3C] font-semibold items-center gap-2 hover:underline">
              View More <span>→</span>
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <FadeIn delay={0.1}><ProfileCard imageSrc="/sarah.png" name="Sarah J., 26" location="London, UK" desc="Creative architect who loves travel, photography and deep..." /></FadeIn>
            <FadeIn delay={0.2}><ProfileCard imageSrc="/david.png" name="David W., 31" location="New York, USA" desc="Tech entrepreneur and fitness enthusiast seeking a partner..." /></FadeIn>
            <FadeIn delay={0.3}><ProfileCard imageSrc="/ananya.png" name="Ananya M., 28" location="Mumbai, India" desc="Classical dancer and educator valuing tradition and modern..." /></FadeIn>
            <FadeIn delay={0.4}><ProfileCard imageSrc="/marcus.png" name="Marcus T., 34" location="Berlin, Germany" desc="Pediatrician and food lover who enjoys quiet weekends..." /></FadeIn>
          </div>
          
          <div className="mt-8 flex justify-center sm:hidden">
            <Link href="#" className="text-[#C89B3C] font-semibold flex items-center gap-2 hover:underline">
              View More <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-[#FAF7F0] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full pointer-events-none">
           <svg viewBox="0 0 100 100" className="absolute right-[-20%] top-[-10%] w-[150%] h-[150%] text-[#F3EAD3] opacity-50" fill="currentColor">
              <circle cx="50" cy="50" r="50" />
           </svg>
        </div>
        <FadeIn direction="up" className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-snug mb-8">
            "Your journey to a lifelong partnership starts with a single, meaningful step."
          </h2>
          <div className="w-24 h-[2px] bg-[#C89B3C] mx-auto mb-6"></div>
          <p className="text-[#C89B3C] italic font-serif text-xl">
            - The SoulBond Philosophy
          </p>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="bg-[#F5F2EA] py-12 border-t border-[#EAE3D1]">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <span className="text-2xl font-serif text-[#C89B3C] font-bold">SoulBond</span>
            <p className="text-gray-500 text-sm max-w-[250px]">
              © 2024 SoulBond Matrimony. Built for life-long partnerships.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-600 font-medium">
            <Link href="#" className="hover:text-[#C89B3C] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#C89B3C] transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-[#C89B3C] transition-colors">Safety Tips</Link>
            <Link href="#" className="hover:text-[#C89B3C] transition-colors">Contact Support</Link>
            <Link href="#" className="text-[#C89B3C] font-semibold hover:underline">Success Stories</Link>
          </div>

          <div className="flex items-center justify-center gap-4 text-[#C89B3C]">
            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-[#C89B3C] hover:text-white transition-all">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-[#C89B3C] hover:text-white transition-all">
              <ThumbsUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProfileCard({ imageSrc, name, location, desc }: { imageSrc: string, name: string, location: string, desc: string }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_15px_-5px_rgba(0,0,0,0.1)] group flex flex-col h-full border border-gray-100 transition-all duration-300 hover:shadow-[0_8px_30px_-5px_rgba(0,0,0,0.15)]">
      {/* Image container */}
      <div className="relative h-72 w-full overflow-hidden bg-gray-100">
        <Image 
          src={imageSrc}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Text over image */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h4 className="text-xl font-serif font-bold">{name}</h4>
          <div className="flex items-center text-sm text-white/80 mt-1">
            <MapPin className="w-4 h-4 mr-1" />
            {location}
          </div>
        </div>
      </div>
      
      {/* Description & Button */}
      <div className="p-5 flex flex-col flex-grow bg-white">
        <p className="text-gray-600 text-sm mb-5 leading-relaxed flex-grow">
          {desc}
        </p>
        <button className="w-full py-2.5 rounded-lg border border-[#C89B3C] text-[#C89B3C] font-semibold text-sm hover:bg-[#C89B3C] hover:text-white transition-all duration-300 active:scale-[0.98]">
          View Profile
        </button>
      </div>
    </div>
  );
}
