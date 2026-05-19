/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, MapPin, Star, Beef, Leaf, Coffee, 
  ChevronRight, Instagram, Twitter, Facebook, ArrowRight 
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  isSecret?: boolean;
}

// --- Data ---
const MAIN_MENU: MenuItem[] = [
  { id: '1', name: 'Double-Double®', description: 'Two beef patties, two slices of cheese, hand-leafed lettuce, tomato, spread, onions', price: '$5.45' },
  { id: '2', name: 'Cheeseburger', description: 'One patty, one slice of American cheese, fresh toppings', price: '$4.20' },
  { id: '3', name: 'French Fries', description: 'Fresh-cut potatoes, cooked to golden perfection', price: '$2.95' },
  { id: '4', name: 'Shakes', description: 'Hand-spun in Chocolate, Vanilla, or Strawberry', price: '$3.55' },
];

const SECRET_MENU: MenuItem[] = [
  { id: 's1', name: 'Animal Style', description: 'Patties mustard-grilled, extra spread, grilled onions, pickles', price: 'Custom' },
  { id: 's2', name: 'Protein Style', description: 'Bun replaced with hand-leafed lettuce', price: 'Custom' },
  { id: 's3', name: '3x3 / 4x4', description: 'Three or four patties and cheese stacked high', price: 'Custom' },
  { id: 's4', name: 'Flying Dutchman', description: 'Two patties, two slices of cheese, nothing else', price: 'Custom' },
  { id: 's5', name: 'Neapolitan Shake', description: 'All three flavors combined', price: 'Custom' },
  { id: 's6', name: 'Wish Burger', description: 'A veggie burger with all the toppings, no meat', price: 'Custom' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Our Story', href: '#story' },
    { name: 'Locations', href: '#locations' },
    { name: 'Secret Menu', href: '#secret' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-red shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <a href="#" className="font-bebas text-3xl md:text-4xl text-brand-yellow font-bold tracking-wider">
          IN-N-OUT <span className="text-white">BURGER</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="font-lato font-bold text-white uppercase tracking-widest text-sm hover:text-brand-yellow transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-brand-red border-2 border-brand-yellow text-brand-yellow px-6 py-2 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-brand-yellow hover:text-brand-red transition-all shadow-md">
            Find Nearest
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-red border-t border-red-400 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-bebas text-2xl text-white tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-brand-yellow text-brand-red px-6 py-3 rounded-md font-bold uppercase tracking-widest w-full">
                Find Location
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-brand-charcoal">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop" 
          alt="Appetizing Burger" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal via-brand-charcoal/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="font-bebas text-6xl md:text-8xl text-white mb-4 leading-tight">
            Fresh. Never Frozen. <br />
            <span className="text-brand-yellow">Always Legendary.</span>
          </h1>
          <p className="font-lato text-xl md:text-2xl text-brand-cream/80 mb-8 italic">
            Made to order, every single time — since 1948.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-red text-white px-10 py-4 rounded-md font-bold uppercase tracking-widest text-lg shadow-xl"
            >
              View Our Menu
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-brand-yellow text-brand-yellow px-10 py-4 rounded-md font-bold uppercase tracking-widest text-lg hover:bg-brand-yellow hover:text-brand-charcoal transition-all"
            >
              Find a Location
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Arrow */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-yellow hidden md:block"
      >
        <div className="w-1 h-20 bg-gradient-to-b from-brand-yellow to-transparent mx-auto"></div>
      </motion.div>
    </section>
  );
};

const MenuCard = ({ item }: { item: MenuItem; key?: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white rounded-xl shadow-xl overflow-hidden border-t-8 border-brand-red group"
  >
    <div className="p-8">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-bebas text-3xl text-brand-charcoal group-hover:text-brand-red transition-colors">{item.name}</h3>
        <span className="bg-brand-cream text-brand-red font-bold px-3 py-1 rounded-full text-lg">{item.price}</span>
      </div>
      <p className="font-lato text-gray-600 mb-6 leading-relaxed">
        {item.description}
      </p>
      <div className="flex items-center text-brand-yellow font-bold text-xs uppercase tracking-widest">
        <div className="w-8 h-[2px] bg-brand-yellow mr-3 font-bold uppercase tracking-widest"></div>
        Customize Your Order
      </div>
    </div>
  </motion.div>
);

const MenuSection = () => {
  return (
    <section id="menu" className="py-24 bg-brand-cream relative overflow-hidden">
      {/* Decorative Burger Outline (CSS) */}
      <div className="absolute -right-20 top-20 opacity-5 pointer-events-none hidden lg:block">
         <div className="w-[500px] h-[400px] border-[20px] border-brand-red rounded-[100px] rotate-12"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl md:text-7xl text-brand-charcoal mb-4">The Menu. Simple. Perfect.</h2>
          <div className="w-24 h-2 bg-brand-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MAIN_MENU.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SecretMenu = () => {
  return (
    <section id="secret" className="py-24 bg-brand-charcoal text-white relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="font-bebas text-5xl md:text-7xl text-brand-yellow leading-tight">Not-So-Secret Menu</h2>
            <div className="w-48 h-2 bg-brand-red mt-2"></div>
          </div>
          <p className="font-lato text-brand-cream/60 max-w-md">
            For those who know exactly what they want. Traditional favorites with a unique twist.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {SECRET_MENU.map((item) => (
            <div key={item.id} className="group cursor-default">
              <h3 className="font-bebas text-3xl text-white group-hover:text-brand-yellow transition-colors mb-3 flex items-center">
                <span className="text-brand-red mr-3">•</span> {item.name}
              </h3>
              <p className="font-lato text-gray-400 border-l border-brand-red/30 pl-4">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StorySection = () => {
  const milestones = [
    { year: '1948', event: 'Founded by Harry and Esther Snyder in Baldwin Park.' },
    { year: '1963', event: 'First expansion beyond Baldwin Park.' },
    { year: '1987', event: 'Harry Snyder Jr. leads a period of major growth.' },
    { year: '2010', event: 'Celebrating 500+ legendary locations.' },
    { year: 'Today', event: 'Still family owned. Still fresh as day one.' },
  ];

  return (
    <section id="story" className="py-24 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="font-bebas text-5xl md:text-7xl text-brand-charcoal mb-8 leading-tight">
            Family Owned. <br />
            <span className="text-brand-red">Since Day One.</span>
          </h2>
          <div className="space-y-6 font-lato text-lg text-gray-700 leading-relaxed">
            <p>
              In 1948, Harry Snyder opened California's first drive-thru hamburger stand in a space barely 10 square feet. Every morning, Harry visited the meat and produce markets to pick out the freshest ingredients.
            </p>
            <p>
              Today, that same commitment to quality remains at our core. We've never gone public and we've never franchised. Why? Because that's the only way to ensure every burger is made exactly the way Harry made it.
            </p>
            <button className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest border-b-2 border-brand-red pb-1 hover:text-brand-charcoal hover:border-brand-charcoal transition-colors">
              Read Our Full Story <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-1 bg-brand-red/20"></div>
          <div className="space-y-12">
            {milestones.map((m, idx) => (
              <motion.div 
                key={m.year}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-12"
              >
                <div className="absolute left-0 top-1 w-9 h-9 bg-brand-red rounded-full flex items-center justify-center text-white font-bebas text-xl z-10 shadow-lg">
                  {m.year === 'Today' ? '★' : ''}
                </div>
                <h4 className="font-bebas text-3xl text-brand-charcoal mb-1">{m.year}</h4>
                <p className="font-lato text-gray-600">{m.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const QualityPromise = () => {
  const promises = [
    { icon: <Beef size={40} />, title: '100% Fresh Beef', desc: 'Never frozen, never microwaved.' },
    { icon: <Leaf size={40} />, title: 'Hand-Leafed Produce', desc: 'Whole heads of lettuce, real tomatoes.' },
    { icon: <Coffee size={40} />, title: 'Freshly Baked Buns', desc: 'Delivered daily from our own bakeries.' },
  ];

  return (
    <section className="bg-brand-yellow py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {promises.map((p, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="w-20 h-20 bg-brand-red text-white flex items-center justify-center rounded-full mb-6 shadow-xl transform -rotate-3">
              {p.icon}
            </div>
            <h3 className="font-bebas text-4xl text-brand-charcoal mb-2">{p.title}</h3>
            <p className="font-lato font-bold text-brand-charcoal/70 uppercase tracking-tight italic">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Locations = () => {
  const sampleLocations = [
    { city: 'Baldwin Park, CA', addr: '13850 Francisquito Ave', hours: '10:30 AM – 1:00 AM' },
    { city: 'Las Vegas, NV', addr: '4888 Dean Martin Dr', hours: '10:30 AM – 1:00 AM' },
    { city: 'Dallas, TX', addr: '4440 N Central Expy', hours: '10:30 AM – 1:00 AM' },
  ];

  return (
    <section id="locations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl md:text-7xl text-brand-charcoal mb-4">We're Closer Than You Think</h2>
          <div className="max-w-xl mx-auto relative mt-8">
            <input 
              type="text" 
              placeholder="Enter City, State, or Zip Code" 
              className="w-full bg-brand-cream border-2 border-brand-red/10 px-6 py-4 rounded-full text-lg focus:outline-none focus:border-brand-red pr-36"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-brand-red text-white px-8 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-brand-charcoal transition-colors">
              Search
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {sampleLocations.map((loc, idx) => (
            <div key={idx} className="bg-brand-cream p-8 rounded-xl border-l-4 border-brand-red hover:shadow-lg transition-all">
              <h4 className="font-bebas text-3xl text-brand-charcoal mb-2">{loc.city}</h4>
              <p className="text-gray-600 mb-4 font-lato">{loc.addr}</p>
              <div className="flex items-center text-sm font-bold text-brand-red mb-6 uppercase tracking-wider">
                <MapPin size={16} className="mr-2" /> {loc.hours}
              </div>
              <button className="w-full border-2 border-brand-charcoal text-brand-charcoal py-2 rounded-md font-bold uppercase tracking-widest text-xs hover:bg-brand-charcoal hover:text-white transition-all">
                Get Directions
              </button>
            </div>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-96 bg-brand-charcoal rounded-2xl relative overflow-hidden flex items-center justify-center p-8 border-4 border-brand-yellow/20">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#DA291C 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="relative text-center">
            <MapPin size={64} className="text-brand-red mx-auto mb-4 animate-bounce" />
            <p className="font-bebas text-3xl text-brand-yellow">Interactive Map View</p>
            <p className="text-white/60 font-lato mt-2 italic font-bold uppercase tracking-widest text-xs">Available in CA, NV, AZ, UT, TX, CO, OR, ID</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'Marcus J.', review: 'The only burger place where I never mind the wait. Always fresh, always hot. Animal style is legendary.', stars: 5, color: 'bg-brand-cream' },
    { name: 'Sarah L.', review: "In-N-Out isn't just food, it's a religious experience. Perfectly crisp fries and the best shakes in the world.", stars: 5, color: 'bg-brand-red text-white' },
    { name: 'David W.', review: 'Simple menu, perfect execution. You can taste the quality in every bite. Been a fan for 30 years!', stars: 5, color: 'bg-brand-cream' },
  ];

  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-bebas text-5xl md:text-7xl text-brand-charcoal text-center mb-16">The People Have Spoken</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`${r.color} p-10 rounded-2xl shadow-xl relative mt-4`}
            >
              <div className="flex mb-4">
                {[...Array(r.stars)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" className="text-brand-yellow mr-1" />
                ))}
              </div>
              <p className="italic text-lg mb-6 leading-relaxed font-lato">"{r.review}"</p>
              <p className="font-bold uppercase tracking-widest text-sm">— {r.name}</p>
              <div className={`absolute -top-4 -right-4 w-12 h-12 ${idx % 2 === 0 ? 'bg-brand-red' : 'bg-brand-yellow'} rounded-full flex items-center justify-center text-white`}>
                 <Star size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section id="contact" className="py-24 bg-brand-red relative overflow-hidden">
      <div className="absolute right-0 bottom-0 opacity-10 font-bebas text-[300px] text-white select-none whitespace-nowrap leading-none translate-y-1/4 translate-x-1/4">
        FRESH BURGERS
      </div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <h2 className="font-bebas text-5xl md:text-7xl text-white mb-4">Get the Freshest Deals</h2>
        <p className="font-lato text-brand-cream/80 text-xl mb-12">
          Be the first to know about secret menu additions, events, and regional specials.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 mb-8">
          <input 
            type="email" 
            placeholder="Your Email Address" 
            className="flex-1 bg-white px-8 py-5 rounded-md text-lg focus:outline-none focus:ring-4 focus:ring-brand-yellow"
          />
          <button className="bg-brand-yellow text-brand-charcoal px-12 py-5 rounded-md font-bold uppercase tracking-widest text-lg hover:bg-brand-charcoal hover:text-white transition-all shadow-2xl">
            Join the Cult
          </button>
        </form>
        <p className="text-xs text-brand-cream/60 font-lato uppercase tracking-widest">
          We value your privacy. Unsubscribe at any time. No spam, just meat.
        </p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-charcoal text-white pt-20 pb-10 border-t-8 border-brand-red">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <a href="#" className="font-bebas text-4xl text-brand-yellow font-bold tracking-wider mb-6 block">
              IN-N-OUT BURGER
            </a>
            <p className="font-lato text-gray-400 mb-8 italic">
              "Quality you can taste. Values you can trust."
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center hover:bg-brand-yellow transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center hover:bg-brand-yellow transition-colors"><Twitter size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center hover:bg-brand-yellow transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h5 className="font-bebas text-2xl mb-6 text-brand-yellow">Explore</h5>
            <ul className="space-y-3 font-lato text-gray-400 uppercase tracking-widest text-xs">
              <li><a href="#menu" className="hover:text-white transition-colors">Full Menu</a></li>
              <li><a href="#locations" className="hover:text-white transition-colors">Locations</a></li>
              <li><a href="#story" className="hover:text-white transition-colors">Our History</a></li>
              <li><a href="#secret" className="hover:text-white transition-colors">Secret Menu</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bebas text-2xl mb-6 text-brand-yellow">Careers</h5>
            <ul className="space-y-3 font-lato text-gray-400 uppercase tracking-widest text-xs">
              <li><a href="#" className="hover:text-white transition-colors">Why Work With Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Apply Now</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Employee Benefits</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Manager Training</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bebas text-2xl mb-6 text-brand-yellow">Support</h5>
            <ul className="space-y-3 font-lato text-gray-400 uppercase tracking-widest text-xs">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Allergen Information</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-xs font-lato text-gray-500 uppercase tracking-widest font-bold">
          © 2025 In-N-Out Burger, Ltd. All rights reserved. <br className="md:hidden" /> 
          <span className="hidden md:inline mx-4">|</span>
          Terms of Service <span className="mx-4">|</span> Privacy Policy
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-lato selection:bg-brand-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <SecretMenu />
        <StorySection />
        <QualityPromise />
        <Locations />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
