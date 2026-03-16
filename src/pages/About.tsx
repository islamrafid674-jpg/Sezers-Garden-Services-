import { PageTransition } from '../components/PageTransition';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

const values = [
  {
    title: 'Precision',
    description: 'Every cut, every planting, every design is executed with meticulous attention to detail.'
  },
  {
    title: 'Care',
    description: 'We treat your garden as if it were our own, prioritizing the health and longevity of your plants.'
  },
  {
    title: 'Reliability',
    description: 'We show up on time, communicate clearly, and deliver on our promises, every single time.'
  }
];

const differentiators = [
  {
    title: 'Fully Insured',
    description: 'Peace of mind knowing your property is protected.'
  },
  {
    title: 'Expert Team',
    description: 'Trained professionals with a passion for horticulture.'
  },
  {
    title: 'Eco-Friendly',
    description: 'Sustainable practices and responsible waste disposal.'
  },
  {
    title: 'Guaranteed Quality',
    description: 'We don\'t leave until you are completely satisfied.'
  }
];

export function About() {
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
              Our Story
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[7rem] font-serif font-light leading-[0.9] tracking-tight mb-8 md:mb-12">
              Cultivating beauty, <br/>
              <span className="italic text-brand-accent">one garden</span> at a time.
            </h1>
            <p className="text-lg md:text-xl text-brand-dark/60 leading-relaxed font-light max-w-2xl text-balance">
              Founded on a passion for horticulture and a commitment to excellence, Sezers Garden Services has been transforming London's outdoor spaces into living works of art.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-1/2"
            >
              <div className="relative overflow-hidden aspect-[3/4] bg-brand-light">
                <img 
                  src="https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/641698617_1265289565699157_6671476559199472222_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=100&ig_cache_key=Mzg0NTQ2NzM3NDMxNjg3OTEzNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=AZG0DJBDCxUQ7kNvwFXrFp6&_nc_oc=AdkWvbXJVZRagpUImKUFdGkjZpkeoZn_9NiOChW2i3mX5gmPsDsTXRhT1xUK-TkHVWQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-2.fna&_nc_gid=eKiaJl99DwTLqjY1xF8VqA&_nc_ss=8&oh=00_AfwLOkjUskNlsfk1TwK8CSiGFz8jhbBkVwmu_erJNh_iEQ&oe=69BE162C" 
                  alt="Gardener at work" 
                  className="w-full h-full object-cover transform transition-transform duration-[2s] hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="w-full lg:w-1/2"
            >
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-brand-dark font-light tracking-tight mb-8 md:mb-12">A passion for <br/><span className="italic text-brand-accent">the outdoors.</span></h2>
              <div className="space-y-6 md:space-y-8 text-brand-dark/60 font-light leading-relaxed text-base md:text-lg">
                <p>
                  What started as a small, local operation has grown into one of London's most trusted names in premium garden care. We believe that a garden is more than just an outdoor space; it's an extension of your home, a sanctuary for relaxation, and a canvas for nature's beauty.
                </p>
                <p>
                  Our team of dedicated professionals brings years of experience, a deep understanding of horticulture, and an unwavering commitment to quality to every project. Whether it's a routine maintenance visit or a complete landscape redesign, we approach our work with the same level of care and precision.
                </p>
                <p>
                  We are proud to serve the London community, creating and maintaining gardens that our clients can enjoy year-round.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-32 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white" />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16 md:mb-24">
            <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs block mb-6">
              Our Philosophy
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif font-light tracking-tight">The principles <br/><span className="italic text-brand-accent">that guide us.</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
                className="text-center group"
              >
                <span className="text-brand-accent/30 font-serif text-6xl italic block mb-8 transition-colors duration-500 group-hover:text-brand-accent">0{index + 1}</span>
                <h3 className="text-3xl font-serif font-light mb-6">{value.title}</h3>
                <p className="text-white/50 font-light leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-brand-light">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 md:mb-24">
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif text-brand-dark font-light tracking-tight mb-6 md:mb-8">Why choose <span className="italic text-brand-accent">Sezers?</span></h2>
              <p className="text-brand-dark/60 font-light text-lg md:text-xl">We set the standard for professional garden care.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16">
              {differentiators.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
                  className="border-t border-brand-dark/10 pt-8"
                >
                  <h3 className="text-2xl font-serif text-brand-dark font-light mb-4">{item.title}</h3>
                  <p className="text-brand-dark/60 font-light leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 lg:py-48 bg-white text-center">
        <div className="container mx-auto px-6 max-w-4xl flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif font-light text-brand-dark mb-12 md:mb-16 leading-tight tracking-tight">
            Let's create something <br/>
            <span className="italic text-brand-accent">beautiful.</span>
          </h2>
          <Link 
            to="/contact" 
            className="group relative flex items-center justify-center w-32 h-32 md:w-48 md:h-48 rounded-full bg-brand-dark text-white overflow-hidden hover:text-brand-dark transition-colors duration-700"
          >
            <div className="absolute inset-0 bg-brand-accent transform scale-y-0 origin-bottom transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-y-100" />
            <span className="relative z-10 text-xs tracking-[0.2em] uppercase font-medium flex flex-col items-center gap-2">
              Start Project
              <ArrowRight className="w-4 h-4 transform transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
