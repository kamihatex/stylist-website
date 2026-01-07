import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Palette, Scissors } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#eff6ff]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#eff6ff]/80 backdrop-blur-md border-b border-[#bfdbfe]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-serif font-bold text-[#1e3a8a] tracking-tight">
            Cobalt <span className="text-[#4361EE]">Atelier</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-[#1e3a8a] hover:text-[#4361EE] transition-colors hidden sm:block">Home</Link>
            <Link to="/booking" className="px-5 py-2.5 bg-[#4361EE] text-white text-sm font-medium rounded-full hover:bg-[#1e3a8a] transition-all shadow-lg shadow-[#4361EE]/20">
              Book Appointment
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#bfdbfe] to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#dbeafe] to-transparent rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-serif text-5xl md:text-7xl font-bold text-[#1e3a8a] leading-[1.1] mb-6"
            >
              Discover Your <br />
              <span className="text-[#4361EE] italic">True Colors</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-lg md:text-xl text-[#1e3a8a]/80 mb-10 max-w-xl leading-relaxed"
            >
              Elevate your personal style with the 16 Seasons framework. 
              We curate wardrobes that harmonize with your natural palette, 
              enhancing your confidence and presence.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/booking" className="group inline-flex items-center gap-2 px-8 py-4 bg-[#1e3a8a] text-white rounded-full font-medium hover:bg-[#4361EE] transition-all shadow-xl shadow-[#1e3a8a]/10">
                Start Your Journey
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-white text-[#1e3a8a] border border-[#bfdbfe] rounded-full font-medium hover:bg-[#f0f9ff] transition-all">
                Learn More
              </button>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Philosophy Section */}
      <section id="about" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#eff6ff] relative shadow-2xl">
                {/* Decorative Elements replacing image */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#eff6ff] to-[#bfdbfe] p-8 flex flex-col justify-center items-center">
                  <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                    <div className="aspect-square rounded-full bg-[#fae8ff] opacity-80 animate-pulse" style={{ animationDuration: '4s' }} />
                    <div className="aspect-square rounded-full bg-[#fce7f3] opacity-80 animate-pulse" style={{ animationDuration: '5s' }} />
                    <div className="aspect-square rounded-full bg-[#e0f2fe] opacity-80 animate-pulse" style={{ animationDuration: '6s' }} />
                    <div className="aspect-square rounded-full bg-[#dcfce7] opacity-80 animate-pulse" style={{ animationDuration: '7s' }} />
                  </div>
                  <div className="mt-8 text-center">
                    <span className="font-serif text-2xl text-[#1e3a8a] italic">16 Seasons</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#4361EE] rounded-full flex items-center justify-center text-white font-serif text-xl z-10 shadow-lg">
                Since 2024
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1e3a8a] mb-8">
                More Than Just <br />
                <span className="text-[#4361EE]">Color Theory</span>
              </h2>
              <p className="text-[#1e3a8a]/70 mb-6 text-lg leading-relaxed">
                The 16 Seasons framework goes beyond the traditional four seasons. It accounts for the nuance of your complexion, eye color, and hair tone to find the precise palette that makes you glow.
              </p>
              <p className="text-[#1e3a8a]/70 mb-8 text-lg leading-relaxed">
                At Cobalt Atelier, we believe that style is an extension of self. Our analysis doesn't just tell you what to wear—it empowers you to express who you are with clarity and elegance.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#eff6ff] p-6 rounded-xl border border-[#bfdbfe]/50">
                  <Palette className="w-8 h-8 text-[#4361EE] mb-3" />
                  <h3 className="font-serif text-lg font-bold text-[#1e3a8a] mb-1">Precision Analysis</h3>
                  <p className="text-sm text-[#1e3a8a]/60">Detailed evaluation of your natural undertones.</p>
                </div>
                <div className="bg-[#eff6ff] p-6 rounded-xl border border-[#bfdbfe]/50">
                  <Scissors className="w-8 h-8 text-[#4361EE] mb-3" />
                  <h3 className="font-serif text-lg font-bold text-[#1e3a8a] mb-1">Curated Style</h3>
                  <p className="text-sm text-[#1e3a8a]/60">Personalized wardrobe recommendations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-[#eff6ff]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-4xl font-bold text-[#1e3a8a] mb-4">Our Services</h2>
            <p className="text-[#1e3a8a]/70">Tailored experiences designed to uncover your perfect aesthetic.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Color Analysis",
                price: "$150",
                desc: "In-depth 16-season analysis to discover your best colors.",
                icon: <Palette className="w-6 h-6" />
              },
              {
                title: "Wardrobe Audit",
                price: "$300",
                desc: "Review your current closet and identify what stays and what goes.",
                icon: <Star className="w-6 h-6" />
              },
              {
                title: "Personal Shopping",
                price: "$450",
                desc: "A guided shopping trip to build your capsule wardrobe.",
                icon: <Scissors className="w-6 h-6" />
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-[#bfdbfe]/30 hover:-translate-y-1 group">
                <div className="w-12 h-12 bg-[#eff6ff] rounded-full flex items-center justify-center text-[#4361EE] mb-6 group-hover:bg-[#4361EE] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#1e3a8a] mb-2">{service.title}</h3>
                <p className="text-[#4361EE] font-medium mb-4">{service.price}</p>
                <p className="text-[#1e3a8a]/60 mb-8">{service.desc}</p>
                <Link to="/booking" className="inline-flex items-center text-sm font-bold text-[#1e3a8a] hover:text-[#4361EE] transition-colors">
                  Book Now <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1e3a8a] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="text-3xl font-serif font-bold tracking-tight mb-6 block">
              Cobalt <span className="text-[#bfdbfe]">Atelier</span>
            </Link>
            <p className="text-[#bfdbfe]/80 max-w-sm">
              Discovering your authentic self through the science of color and the art of style.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-[#bfdbfe]/80">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/booking" className="hover:text-white transition-colors">Book Appointment</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Services</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-[#bfdbfe]/80">
              <li>hello@cobaltatelier.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Sapphire Blvd, Suite 400</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-[#bfdbfe]/10 text-center text-[#bfdbfe]/40 text-sm">
          © 2024 Cobalt Atelier. All rights reserved.
        </div>
      </footer>
    </div>
  );
}