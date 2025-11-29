import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  CheckCircle2, 
  Globe, 
  Check,
  PlayCircle,
  Code,
  PenTool,
  Megaphone,
  Video,
  Music,
  Cpu,
  Database,
  Camera,
  Heart
} from 'lucide-react';

// --- Components ---

const Navbar = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white text-gray-700 shadow-sm py-4' : 'bg-transparent text-white py-6'}`}>
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-4">
          <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Menu className={`w-8 h-8 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
          </button>
          <a href="#" className="text-3xl font-black tracking-tighter">
            fiverr<span className="text-[#1dbf73]">.</span>
          </a>
          {/* Search bar (only visible on scroll or inner pages in real site, showing here for completeness if scrolled) */}
          <div className={`hidden lg:flex ${isScrolled ? 'opacity-100 visible' : 'opacity-0 invisible'} transition-all ml-8 relative w-[400px]`}>
            <input 
              type="text" 
              placeholder="What service are you looking for?" 
              className="w-full border border-gray-300 rounded-md py-2.5 pl-4 pr-10 focus:outline-none focus:border-black"
            />
            <button className="absolute right-0 top-0 h-full bg-[#222325] text-white px-4 rounded-r-md">
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-6 font-semibold text-[16px]">
          <a href="#" className="hover:text-[#1dbf73] transition-colors">Fiverr Pro</a>
          <a href="#" className="hover:text-[#1dbf73] transition-colors">Explore</a>
          <a href="#" className="flex items-center gap-1 hover:text-[#1dbf73] transition-colors">
            <Globe size={18} /> English
          </a>
          <a href="#" className="hover:text-[#1dbf73] transition-colors">Become a Seller</a>
          <a href="#" className="hover:text-[#1dbf73] transition-colors">Sign in</a>
          <button className={`px-6 py-1.5 rounded border transition-all ${isScrolled ? 'border-[#1dbf73] text-[#1dbf73] hover:bg-[#1dbf73] hover:text-white' : 'border-white text-white hover:bg-white hover:text-[#1dbf73]'}`}>
            Join
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 text-gray-800 flex flex-col p-6 animate-in slide-in-from-left">
          <div className="flex justify-between items-center mb-8">
            <span className="text-2xl font-black">fiverr<span className="text-[#1dbf73]">.</span></span>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
          </div>
          <div className="flex flex-col gap-6 text-xl font-semibold">
            <a href="#">Sign in</a>
            <a href="#" className="text-[#1dbf73]">Join</a>
            <hr />
            <a href="#">Fiverr Pro</a>
            <a href="#">Explore</a>
            <a href="#">English</a>
            <a href="#">Become a Seller</a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const placeholders = ['"website development"', '"logo design"', '"video editing"', '"ai services"'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[680px] flex items-center bg-[#023a15] text-white overflow-hidden">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=2070&auto=format&fit=crop" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-60 md:opacity-100"
        />
        <div className="absolute inset-0 bg-black/40 md:bg-transparent"></div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 w-full relative z-10 flex flex-col justify-center h-full">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-2xl mb-8">
          Find the right <i className="font-serif font-light">freelance</i> <br/> service, right away
        </h1>
        
        {/* Search Box */}
        <div className="bg-white rounded-md flex w-full max-w-2xl h-12 md:h-14 items-center pl-4 pr-2 shadow-lg mb-6">
          <input 
            type="text" 
            className="flex-grow h-full text-gray-600 text-lg outline-none"
            placeholder={`Search for ${placeholders[currentPlaceholder]}`}
          />
          <button className="bg-[#1dbf73] hover:bg-[#19a463] text-white h-10 md:h-11 px-6 rounded font-semibold transition-colors">
            Search
          </button>
        </div>

        {/* Popular Tags */}
        <div className="hidden md:flex items-center gap-4 text-sm font-semibold">
          <span className="text-gray-200">Popular:</span>
          <button className="border border-white/50 px-3 py-1 rounded-full hover:bg-white hover:text-[#023a15] transition-all">Website Design</button>
          <button className="border border-white/50 px-3 py-1 rounded-full hover:bg-white hover:text-[#023a15] transition-all">WordPress</button>
          <button className="border border-white/50 px-3 py-1 rounded-full hover:bg-white hover:text-[#023a15] transition-all">Logo Design</button>
          <button className="border border-white/50 px-3 py-1 rounded-full hover:bg-white hover:text-[#023a15] transition-all">AI Services</button>
        </div>
      </div>
    </div>
  );
};

const TrustedBy = () => {
  return (
    <div className="bg-[#fafafa] py-8 flex justify-center items-center overflow-hidden">
      <div className="max-w-[1400px] flex gap-8 md:gap-16 items-center text-gray-400 font-bold text-xl grayscale opacity-70">
        <span className="hidden md:inline text-xs font-semibold text-gray-300 mr-4">Trusted by:</span>
        <span className="flex items-center gap-1"><span className="text-2xl font-black italic">Meta</span></span>
        <span className="flex items-center gap-1"><span className="text-2xl font-serif font-bold">Google</span></span>
        <span className="flex items-center gap-1"><span className="text-2xl font-sans tracking-wide font-bold text-red-500">NETFLIX</span></span>
        <span className="flex items-center gap-1"><span className="text-2xl font-bold italic">P&G</span></span>
        <span className="flex items-center gap-1"><span className="text-2xl font-bold italic text-blue-800">PayPal</span></span>
      </div>
    </div>
  );
};

const CategoryCard = ({ icon: Icon, title, href }) => (
  <a href={href} className="group flex flex-col items-start gap-2 p-6 rounded-lg border border-transparent hover:shadow-lg hover:border-gray-200 transition-all cursor-pointer bg-white">
    <div className="relative">
      <Icon className="w-8 h-8 text-gray-700 group-hover:text-[#1dbf73] transition-colors mb-2" />
      <div className="h-0.5 w-8 bg-gray-200 group-hover:bg-[#1dbf73] transition-colors"></div>
    </div>
    <span className="font-semibold text-gray-700 text-sm group-hover:text-black">{title}</span>
  </a>
);

const PopularServiceCard = ({ title, subtitle, bgImage, color }) => (
  <div className={`relative min-w-[250px] md:min-w-[280px] h-[350px] rounded-lg overflow-hidden cursor-pointer hover:opacity-95 transition-opacity`}>
    <img src={bgImage} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform hover:scale-105 duration-700" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-start pt-8">
      <span className="text-white text-sm font-medium mb-1">{subtitle}</span>
      <h3 className="text-white text-2xl font-bold leading-tight">{title}</h3>
    </div>
  </div>
);

const BenefitItem = ({ title, description }) => (
  <div className="mb-6">
    <div className="flex items-center gap-2 mb-2">
      <CheckCircle2 className="text-gray-500 min-w-[24px]" size={24} />
      <h3 className="font-bold text-lg text-[#404145]">{title}</h3>
    </div>
    <p className="text-[#62646a] text-[17px] leading-7 pl-8">{description}</p>
  </div>
);

const GigsSection = () => {
    const gigs = [
        {
            image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=400",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "Lara Snow",
            level: "Top Rated",
            desc: "I will design a modern minimalist logo for your business",
            rating: "5.0",
            reviews: "1k+",
            price: "50"
        },
        {
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400",
            avatar: "https://i.pravatar.cc/150?u=2",
            name: "Dev Wizard",
            level: "Level 2",
            desc: "I will build a responsive wordpress website with elementor",
            rating: "4.9",
            reviews: "453",
            price: "120"
        },
        {
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400",
            avatar: "https://i.pravatar.cc/150?u=3",
            name: "Data King",
            level: "Level 1",
            desc: "I will visualize your data into interactive dashboards",
            rating: "4.8",
            reviews: "82",
            price: "85"
        },
        {
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400",
            avatar: "https://i.pravatar.cc/150?u=4",
            name: "AI Artist",
            level: "Level 2",
            desc: "I will create stunning ai art for your nft collection",
            rating: "5.0",
            reviews: "210",
            price: "40"
        }
    ];

    return (
        <div className="py-24 bg-white max-w-[1400px] mx-auto px-6">
            <h2 className="text-3xl font-bold text-[#404145] mb-8">Recently Viewed & More</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {gigs.map((gig, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer bg-white group">
                        <div className="h-48 overflow-hidden">
                            <img src={gig.image} alt={gig.desc} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-4">
                            <div className="flex items-center gap-3 mb-3">
                                <img src={gig.avatar} alt={gig.name} className="w-8 h-8 rounded-full" />
                                <div>
                                    <h4 className="font-bold text-sm text-[#404145] hover:underline">{gig.name}</h4>
                                    <span className="text-xs text-[#b5b6ba] font-semibold">{gig.level}</span>
                                </div>
                            </div>
                            <p className="text-[#404145] text-sm leading-6 mb-2 line-clamp-2 hover:text-[#1dbf73]">{gig.desc}</p>
                            <div className="flex items-center gap-1 mb-4">
                                <Star size={14} className="text-black fill-black" />
                                <span className="font-bold text-[#b5b6ba] text-sm">{gig.rating}</span>
                                <span className="text-[#b5b6ba] text-sm">({gig.reviews})</span>
                            </div>
                        </div>
                        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between bg-white">
                            <Heart size={18} className="text-[#74767e] hover:fill-red-500 hover:text-red-500 transition-colors" />
                            <div className="text-xs font-semibold text-[#74767e] uppercase tracking-wide">
                                Starting at <span className="text-lg text-[#404145] normal-case ml-1">${gig.price}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const Footer = () => {
    const categories = ["Graphics & Design", "Digital Marketing", "Writing & Translation", "Video & Animation", "Music & Audio", "Programming & Tech", "Data", "Business", "Lifestyle"];
    const about = ["Careers", "Press & News", "Partnerships", "Privacy Policy", "Terms of Service", "Intellectual Property Claims", "Investor Relations"];
    const support = ["Help & Support", "Trust & Safety", "Selling on Fiverr", "Buying on Fiverr"];

    return (
        <div className="border-t border-gray-200 pt-16 pb-8 bg-white">
            <div className="max-w-[1400px] mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    <div>
                        <h4 className="font-bold text-[#404145] mb-4">Categories</h4>
                        <ul className="flex flex-col gap-3 text-[#74767e]">
                            {categories.map((item, i) => <li key={i}><a href="#" className="hover:underline">{item}</a></li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#404145] mb-4">About</h4>
                        <ul className="flex flex-col gap-3 text-[#74767e]">
                            {about.map((item, i) => <li key={i}><a href="#" className="hover:underline">{item}</a></li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#404145] mb-4">Support</h4>
                        <ul className="flex flex-col gap-3 text-[#74767e]">
                            {support.map((item, i) => <li key={i}><a href="#" className="hover:underline">{item}</a></li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#404145] mb-4">Community</h4>
                        <ul className="flex flex-col gap-3 text-[#74767e]">
                            <li><a href="#" className="hover:underline">Customer Success Stories</a></li>
                            <li><a href="#" className="hover:underline">Community Hub</a></li>
                            <li><a href="#" className="hover:underline">Forum</a></li>
                            <li><a href="#" className="hover:underline">Events</a></li>
                            <li><a href="#" className="hover:underline">Blog</a></li>
                            <li><a href="#" className="hover:underline">Affiliates</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#404145] mb-4">More From Fiverr</h4>
                        <ul className="flex flex-col gap-3 text-[#74767e]">
                            <li><a href="#" className="hover:underline">Fiverr Pro</a></li>
                            <li><a href="#" className="hover:underline">Fiverr Logo Maker</a></li>
                            <li><a href="#" className="hover:underline">Fiverr Guides</a></li>
                            <li><a href="#" className="hover:underline">Get Inspired</a></li>
                            <li><a href="#" className="hover:underline">Fiverr Select</a></li>
                        </ul>
                    </div>
                </div>
                
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200">
                    <div className="flex items-center gap-6 mb-4 md:mb-0">
                        <span className="text-2xl font-black text-[#74767e]">fiverr<span className="text-gray-400">.</span></span>
                        <span className="text-sm text-[#74767e]">© Fiverr International Ltd. 2025</span>
                    </div>
                    <div className="flex items-center gap-6">
                         {/* Social icons would go here, simplified for this file */}
                         <div className="flex gap-4 text-[#74767e]">
                            <span className="cursor-pointer hover:bg-gray-100 p-2 rounded-full"><Globe size={20}/></span>
                         </div>
                         <button className="flex items-center gap-2 text-[#74767e] font-semibold text-sm hover:bg-gray-100 px-3 py-1 rounded-full">
                            <Globe size={16}/> English
                         </button>
                         <button className="flex items-center gap-2 text-[#74767e] font-semibold text-sm hover:bg-gray-100 px-3 py-1 rounded-full">
                            $ USD
                         </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans antialiased bg-white selection:bg-[#1dbf73] selection:text-white">
      <Navbar isScrolled={isScrolled} />
      <Hero />
      <TrustedBy />

      {/* Popular Services Slider Area */}
      <section className="py-24 max-w-[1400px] mx-auto px-6">
        <h2 className="text-3xl font-bold text-[#404145] mb-8">Popular services</h2>
        <div className="flex overflow-x-auto gap-6 pb-6 scrollbar-hide">
          <PopularServiceCard 
            subtitle="Add talent to AI" 
            title="AI Artists" 
            bgImage="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_550,dpr_2.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156477/website-development.jpg"
          />
          <PopularServiceCard 
            subtitle="Build your brand" 
            title="Logo Design" 
            bgImage="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_550,dpr_2.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156494/logo-design.jpg"
          />
          <PopularServiceCard 
            subtitle="Customize your site" 
            title="WordPress" 
            bgImage="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_550,dpr_2.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156494/wordpress.jpg"
          />
          <PopularServiceCard 
            subtitle="Share your message" 
            title="Voice Over" 
            bgImage="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_550,dpr_2.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156479/voice-over.jpg"
          />
          <PopularServiceCard 
            subtitle="Engage your audience" 
            title="Video Explainer" 
            bgImage="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_550,dpr_2.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156476/video-explainer.jpg"
          />
           <PopularServiceCard 
            subtitle="Reach more customers" 
            title="SEO" 
            bgImage="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_550,dpr_2.0/v1/attachments/generic_asset/asset/798403f5b92b1b5af997acc704a3d21c-1702465156488/seo.jpg"
          />
        </div>
      </section>

      {/* Selling Points Section */}
      <section className="bg-[#f1fdf7] py-24">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-[#404145] mb-8">The best part? Everything.</h2>
            <BenefitItem 
              title="Stick to your budget" 
              description="Find the right service for every price point. No hourly rates, just project-based pricing." 
            />
            <BenefitItem 
              title="Get quality work done quickly" 
              description="Hand your project over to a talented freelancer in minutes, get long-lasting results." 
            />
            <BenefitItem 
              title="Pay when you're happy" 
              description="Upfront quotes mean no surprises. Payments only get released when you approve." 
            />
            <BenefitItem 
              title="Count on 24/7 support" 
              description="Our round-the-clock support team is available to help anytime, anywhere." 
            />
          </div>
          <div className="flex-1 w-full relative">
            <div className="relative rounded-md overflow-hidden shadow-lg cursor-pointer group w-full">
              <img src="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_700,dpr_1.0/v1/attachments/generic_asset/asset/089e3bb9352f90802ad07ad9f6a4a450-1599517407052/selling-proposition-still-1400-x1.png" alt="Video thumbnail" className="w-full" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-all">
                <PlayCircle size={64} className="text-white fill-black/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* Categories Grid */}
       <section className="py-24 max-w-[1400px] mx-auto px-6">
        <h2 className="text-3xl font-bold text-[#404145] mb-12">You need it, we've got it</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <CategoryCard icon={PenTool} title="Graphics & Design" href="#" />
            <CategoryCard icon={Megaphone} title="Digital Marketing" href="#" />
            <CategoryCard icon={Code} title="Programming & Tech" href="#" />
            <CategoryCard icon={Camera} title="Photography" href="#" />
            <CategoryCard icon={Video} title="Video & Animation" href="#" />
            <CategoryCard icon={Cpu} title="AI Services" href="#" />
            <CategoryCard icon={Music} title="Music & Audio" href="#" />
            <CategoryCard icon={Database} title="Data" href="#" />
            <CategoryCard icon={Check} title="Business" href="#" />
            <CategoryCard icon={Globe} title="Writing & Translation" href="#" />
        </div>
      </section>

      {/* Business Solution */}
      <section className="bg-[#0d084d] text-white py-24">
         <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    fiverr <span className="font-light">pro.</span>
                </h2>
                <h3 className="text-3xl font-bold mb-6">We're here for your <br/> e-Commerce business</h3>
                <p className="text-lg mb-8 leading-8">
                    To scale your business, you need the right tools and talent. Fiverr Pro offers a curated catalog of top-tier freelancers and business tools to help you grow.
                </p>
                <button className="bg-[#1dbf73] hover:bg-[#19a463] text-white px-8 py-3 rounded font-bold text-lg transition-colors">
                    Try Fiverr Pro
                </button>
            </div>
            <div className="flex-1">
                <img 
                    src="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_870,dpr_2.0/v1/attachments/generic_asset/asset/51c15259678025ddcf02e4d2b973c37d-1690385002830/1600x1200_B.png" 
                    alt="Fiverr Pro" 
                    className="w-full rounded-lg shadow-lg"
                />
            </div>
         </div>
      </section>

      <GigsSection />
      <Footer />
    </div>
  );
}