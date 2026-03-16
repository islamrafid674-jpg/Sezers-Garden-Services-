import { PageTransition } from '../components/PageTransition';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

const serviceCategories = [
  {
    id: 'lawn-care',
    title: 'Lawn Care',
    description: 'Achieve a lush, healthy, and perfectly manicured lawn with our professional care services.',
    benefits: ['Improves lawn health and density', 'Enhances curb appeal with perfect striping', 'Prevents moss and weed buildup'],
    services: [
      { name: 'Lawn Mowing', desc: 'Regular, precise cuts tailored to your grass type.' },
      { name: 'Lawn Striping', desc: 'Professional striping for that classic, pristine look.' },
      { name: 'Lawn Scarification', desc: 'Removing thatch and moss to let your lawn breathe and thrive.' },
    ],
    image: 'https://img.freepik.com/premium-photo/gardener-mowing-lawn-landscape-design_179755-9075.jpg'
  },
  {
    id: 'maintenance',
    title: 'Garden Maintenance',
    description: 'Keep your garden looking its best year-round with our comprehensive maintenance packages.',
    benefits: ['Saves you time and effort', 'Ensures consistent garden health', 'Prepares your garden for changing seasons'],
    services: [
      { name: 'Garden Cleanup', desc: 'Thorough clearing of debris, leaves, and overgrown areas.' },
      { name: 'Weed Removal', desc: 'Effective and safe eradication of unwanted weeds.' },
      { name: 'Seasonal Maintenance', desc: 'Tailored care to prepare your garden for spring growth or winter rest.' },
    ],
    image: 'https://www.lostcoastplanttherapy.com/cdn/shop/articles/seasonal-garden-maintenance-01_520x500_3edaec1b-cdc6-4ef7-930e-e90a2beb3bc4.jpg?v=1738291002'
  },
  {
    id: 'pruning',
    title: 'Pruning & Plant Care',
    description: 'Expert pruning and care to encourage healthy growth, beautiful blooms, and structural integrity.',
    benefits: ['Promotes vigorous plant growth', 'Maintains desired shape and size', 'Prevents disease and pest infestations'],
    services: [
      { name: 'Wisteria Pruning', desc: 'Specialized pruning to maximize spectacular spring displays.' },
      { name: 'Hedge Trimming', desc: 'Sharp, clean lines for formal hedges or careful shaping for informal ones.' },
      { name: 'Plant Health Care', desc: 'Monitoring, feeding, and treating plants to ensure optimal vitality.' },
    ],
    image: 'https://img.freepik.com/free-photo/male-hands-cutting-bushes-with-big-scissors_651396-1549.jpg?semt=ais_hybrid&w=740&q=80'
  },
  {
    id: 'landscaping',
    title: 'Landscaping',
    description: 'Transform your outdoor space with our professional landscaping and renovation services.',
    benefits: ['Increases property value', 'Creates functional and beautiful outdoor living areas', 'Low-maintenance design options'],
    services: [
      { name: 'Front Garden Renovation', desc: 'Boost your home\'s curb appeal with a complete redesign.' },
      { name: 'Stone Garden Installation', desc: 'Elegant, low-maintenance stone features and pathways.' },
      { name: 'Complete Garden Makeovers', desc: 'From design to execution, a total transformation of your space.' },
    ],
    image: 'https://www.einsurance.com/wp-content/uploads/lawn-care-insurance-for-your-business.jpg'
  }
];

export function Services() {
  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 md:pt-48 pb-16 md:pb-24 bg-brand-light text-brand-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
          <Leaf className="absolute -top-24 -right-24 w-96 h-96 text-brand-dark/[0.02] transform -rotate-45" />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl"
          >
            <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs block mb-8">
              Our Expertise
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[7rem] font-serif font-light leading-[0.9] tracking-tight mb-8 md:mb-12">
              Meticulous care for <br/>
              <span className="italic text-brand-accent">extraordinary</span> spaces.
            </h1>
            <p className="text-lg md:text-xl text-brand-dark/60 leading-relaxed font-light max-w-2xl text-balance">
              From precise lawn striping to complete garden transformations, we offer a full suite of professional services to elevate your property.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="space-y-24 md:space-y-48">
            {serviceCategories.map((category, index) => (
              <div key={category.id} id={category.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 lg:gap-32 items-center`}>
                
                {/* Image Side */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full lg:w-1/2"
                >
                  <div className="relative overflow-hidden aspect-[3/4] bg-brand-light">
                    <img 
                      src={category.image} 
                      alt={category.title} 
                      className="w-full h-full object-cover transform transition-transform duration-[2s] hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </motion.div>

                {/* Content Side */}
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                  className="w-full lg:w-1/2"
                >
                  <div className="flex items-baseline gap-4 md:gap-6 mb-6 md:mb-8">
                    <span className="text-xs md:text-sm font-sans tracking-widest text-brand-accent">0{index + 1}</span>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-brand-dark font-light tracking-tight">{category.title}</h2>
                  </div>
                  
                  <p className="text-brand-dark/60 text-base md:text-lg mb-12 md:mb-16 leading-relaxed font-light max-w-lg">
                    {category.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div>
                      <h3 className="text-[10px] font-medium tracking-[0.2em] uppercase text-brand-dark/40 mb-8">What We Do</h3>
                      <ul className="space-y-8">
                        {category.services.map((service, idx) => (
                          <li key={idx} className="border-t border-brand-dark/5 pt-6">
                            <strong className="block text-brand-dark font-serif text-xl font-light mb-3">{service.name}</strong>
                            <span className="text-brand-dark/60 text-sm font-light leading-relaxed block">{service.desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-[10px] font-medium tracking-[0.2em] uppercase text-brand-dark/40 mb-8">The Benefits</h3>
                      <ul className="space-y-6">
                        {category.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-4 text-brand-dark/60 text-sm font-light leading-relaxed">
                            <span className="text-brand-accent mt-1 text-xs">✦</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 lg:py-48 bg-brand-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full border border-white" />
        </div>
        
        <div className="container mx-auto px-6 max-w-4xl relative z-10 flex flex-col items-center">
          <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-8 block">Ready to Begin?</span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif font-light mb-12 md:mb-16 leading-tight tracking-tight">
            Ready to enhance your <br/>
            <span className="italic text-brand-accent">garden?</span>
          </h2>
          <Link 
            to="/contact" 
            className="group relative flex items-center justify-center w-32 h-32 md:w-48 md:h-48 rounded-full bg-brand-accent text-brand-dark overflow-hidden hover:text-white transition-colors duration-700"
          >
            <div className="absolute inset-0 bg-white transform scale-y-0 origin-bottom transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-y-100" />
            <span className="relative z-10 text-xs tracking-[0.2em] uppercase font-medium flex flex-col items-center gap-2">
              Get a Quote
              <ArrowRight className="w-4 h-4 transform transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
