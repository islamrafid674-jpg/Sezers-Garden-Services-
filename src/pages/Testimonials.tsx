import { PageTransition } from '../components/PageTransition';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Eleanor Vance',
    location: 'Chelsea',
    text: 'Sezers transformed our overgrown backyard into a stunning, low-maintenance courtyard. Their attention to detail and professionalism were exceptional from start to finish.',
    rating: 5,
    service: 'Complete Garden Makeover'
  },
  {
    id: 2,
    name: 'James Harrington',
    location: 'Richmond',
    text: 'The team is incredibly reliable and knowledgeable. Our lawn has never looked better, and the precision of their striping is always a talking point when we have guests.',
    rating: 5,
    service: 'Regular Lawn Care'
  },
  {
    id: 3,
    name: 'Sophia Sterling',
    location: 'Wimbledon',
    text: 'I was nervous about having our ancient wisteria pruned, but the experts at Sezers handled it with such care. The blooms this spring were the best we\'ve ever had.',
    rating: 5,
    service: 'Specialist Pruning'
  },
  {
    id: 4,
    name: 'Marcus Thorne',
    location: 'Kensington',
    text: 'A truly premium service. They don\'t just maintain the garden; they curate it. The team is polite, tidy, and their horticultural knowledge is evident in the results.',
    rating: 5,
    service: 'Garden Maintenance'
  }
];

export function Testimonials() {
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
              Client Voices
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[7rem] font-serif font-light leading-[0.9] tracking-tight mb-8 md:mb-12">
              Words from our <br/>
              <span className="italic text-brand-accent">valued clients.</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-dark/60 leading-relaxed font-light max-w-2xl text-balance">
              Don't just take our word for it. Read what homeowners across London have to say about their experience with Sezers Garden Services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
                className="border-t border-brand-dark/10 pt-16 relative group"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-brand-accent transform scale-x-0 origin-left transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-x-100" />
                
                <div className="flex gap-1 mb-8">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-brand-accent text-lg">★</span>
                  ))}
                </div>
                
                <p className="text-xl sm:text-2xl md:text-4xl font-serif font-light text-brand-dark mb-8 md:mb-12 leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                <div>
                  <h4 className="font-serif font-light text-brand-dark text-xl mb-2">{testimonial.name}</h4>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-brand-dark/40 uppercase tracking-[0.2em] text-[10px] font-medium">{testimonial.location}</span>
                    <span className="w-1 h-1 rounded-full bg-brand-accent/50"></span>
                    <span className="text-brand-accent font-serif italic">{testimonial.service}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 lg:py-48 bg-brand-dark text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white" />
        </div>
        <div className="container mx-auto px-6 max-w-4xl flex flex-col items-center relative z-10">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif font-light text-white mb-12 md:mb-16 leading-tight tracking-tight">
            Experience the <br/>
            <span className="italic text-brand-accent">difference.</span>
          </h2>
          <Link 
            to="/contact" 
            className="group relative flex items-center justify-center w-32 h-32 md:w-48 md:h-48 rounded-full bg-white text-brand-dark overflow-hidden hover:text-white transition-colors duration-700"
          >
            <div className="absolute inset-0 bg-brand-accent transform scale-y-0 origin-bottom transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-y-100" />
            <span className="relative z-10 text-xs tracking-[0.2em] uppercase font-medium flex flex-col items-center gap-2">
              Consultation
              <ArrowRight className="w-4 h-4 transform transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
