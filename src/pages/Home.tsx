import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { PageTransition } from '../components/PageTransition';
import { useRef } from 'react';
import { ArrowRight, Leaf } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'Lawn Care',
    description: 'Precision mowing, perfect striping, and expert scarification for a healthy, lush lawn that commands attention.',
    image: 'https://img.freepik.com/premium-photo/gardener-mowing-lawn-landscape-design_179755-9075.jpg'
  },
  {
    id: '02',
    title: 'Garden Maintenance',
    description: 'Comprehensive cleanup, weed removal, and seasonal maintenance to keep your outdoor space pristine year-round.',
    image: 'https://www.lostcoastplanttherapy.com/cdn/shop/articles/seasonal-garden-maintenance-01_520x500_3edaec1b-cdc6-4ef7-930e-e90a2beb3bc4.jpg?v=1738291002'
  },
  {
    id: '03',
    title: 'Pruning & Plant Care',
    description: 'Expert wisteria pruning, hedge trimming, and plant health care to encourage vigorous growth and beautiful blooms.',
    image: 'https://img.freepik.com/free-photo/male-hands-cutting-bushes-with-big-scissors_651396-1549.jpg?semt=ais_hybrid&w=740&q=80'
  },
  {
    id: '04',
    title: 'Landscaping',
    description: 'Front garden renovations, stone installations, and complete makeovers designed to elevate your property.',
    image: 'https://www.einsurance.com/wp-content/uploads/lawn-care-insurance-for-your-business.jpg'
  },
];

export function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[100svh] min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-dark">
        <motion.div style={{ y, opacity, scale }} className="absolute inset-0 z-0">
          <img 
            src="https://www.perenniallawncare.com/wp-content/uploads/2024/11/Lawn-Care-1.jpg" 
            alt="Beautifully landscaped garden" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/20 to-brand-dark/90" />
        </motion.div>
        
        <div className="container mx-auto px-6 md:px-12 z-10 text-white pt-24 pb-32 md:py-0 flex flex-col items-center text-center">
          <div className="max-w-6xl w-full">
            <div className="overflow-hidden mb-6 md:mb-8 flex justify-center">
              <motion.div 
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4 text-brand-accent font-sans tracking-[0.3em] uppercase text-xs md:text-sm"
              >
                <span className="w-12 h-[1px] bg-brand-accent/50" />
                London's Premier Landscaping
                <span className="w-12 h-[1px] bg-brand-accent/50" />
              </motion.div>
            </div>
            
            <div className="mb-8 md:mb-12">
              <motion.h1 
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-serif font-light leading-tight tracking-tight pt-[7px] pb-[5px] -mr-[3px] -mb-[2px] -mt-[3px] italic"
              >
                Artistry in <br/>
                <span className="text-brand-accent font-normal">Nature.</span>
              </motion.h1>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-6 md:gap-10"
            >
              <p className="text-white/80 text-base md:text-lg leading-relaxed font-light max-w-xl text-balance -mr-[2px]">
                Elevating outdoor spaces across London with precision, care, and an unwavering commitment to quality. We don't just maintain gardens; we curate them.
              </p>
              
              <Link 
                to="/contact" 
                className="group relative flex items-center justify-center w-32 h-32 md:w-40 md:h-40 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm overflow-hidden hover:border-brand-accent transition-colors duration-700"
              >
                <div className="absolute inset-0 bg-brand-accent transform scale-y-0 origin-bottom transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-y-100" />
                <span className="relative z-10 text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-500 group-hover:text-brand-dark flex flex-col items-center gap-2">
                  Discover
                  <ArrowRight className="w-4 h-4 transform transition-transform duration-500 group-hover:translate-y-1 group-hover:rotate-90" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-4 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4 z-20"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 writing-vertical-rl hidden sm:block">Scroll</span>
          <div className="w-[1px] h-8 md:h-16 bg-white/20 overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-full h-1/2 bg-brand-accent"
            />
          </div>
        </motion.div>
      </section>

      {/* Intro Statement */}
      <section className="py-20 md:py-32 lg:py-48 bg-brand-light relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <Leaf className="absolute -top-24 -right-24 w-96 h-96 text-brand-dark/[0.02] transform -rotate-45" />
          <Leaf className="absolute -bottom-24 -left-24 w-96 h-96 text-brand-dark/[0.02] transform rotate-45" />
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto text-center"
          >
            <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-8 block">The Philosophy</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif text-brand-dark leading-[1.1] tracking-tight text-balance">
              We believe a garden is more than just an outdoor space. It's a <span className="italic text-brand-accent font-light">living sanctuary</span> that requires meticulous care and vision.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Editorial Services Layout */}
      <section className="py-20 md:py-32 bg-white relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-6 block">Our Expertise</span>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif text-brand-dark leading-tight tracking-tight">
                Curated <br className="hidden md:block"/> Services.
              </h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-4 text-xs tracking-[0.2em] uppercase font-medium text-brand-dark group pb-4">
              <span className="relative overflow-hidden pb-1">
                Explore All Services
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-dark transform origin-left transition-transform duration-500 ease-[0.22,1,0.36,1] group-hover:scale-x-0" />
              </span>
              <div className="w-10 h-10 rounded-full border border-brand-dark/20 flex items-center justify-center transition-colors duration-500 group-hover:bg-brand-dark group-hover:text-white">
                <ArrowRight className="w-4 h-4 transform transition-transform duration-500 group-hover:translate-x-1" />
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-8 bg-brand-light">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transform transition-transform duration-[1.5s] ease-[0.22,1,0.36,1] group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-dark/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="flex items-baseline gap-6 mb-4">
                  <span className="text-sm font-sans tracking-widest text-brand-accent">{service.id}</span>
                  <h3 className="text-3xl md:text-4xl font-serif text-brand-dark group-hover:text-brand-accent transition-colors duration-500">{service.title}</h3>
                </div>
                <p className="text-brand-dark/60 text-lg leading-relaxed font-light max-w-md pl-12">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax Image Break */}
      <section className="relative h-[70vh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://cdn.hibuwebsites.com/149ce9983db24aad972c592cec15c9cd/dms3rep/multi/RSshutterstock_386429833.jpg" 
            alt="Detail of garden" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-dark/30" />
        </div>
        <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-serif text-white font-light tracking-tight text-center">
            Cultivating <br/>
            <span className="italic text-brand-accent">Elegance.</span>
          </h2>
        </div>
      </section>

      {/* Massive CTA */}
      <section className="py-20 md:py-32 lg:py-48 bg-brand-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full border border-white" />
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-8 block">Ready to Begin?</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-[1] tracking-tight mb-12 md:mb-16">
              Let's create your <br/>
              <span className="italic text-brand-accent">masterpiece.</span>
            </h2>
            <Link 
              to="/contact" 
              className="group relative flex items-center justify-center w-32 h-32 md:w-48 md:h-48 rounded-full bg-brand-accent text-brand-dark overflow-hidden hover:text-white transition-colors duration-700"
            >
              <div className="absolute inset-0 bg-white transform scale-y-0 origin-bottom transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-y-100" />
              <span className="relative z-10 text-xs tracking-[0.2em] uppercase font-medium flex flex-col items-center gap-2">
                Start Project
                <ArrowRight className="w-4 h-4 transform transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
