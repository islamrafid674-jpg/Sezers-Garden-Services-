import { PageTransition } from '../components/PageTransition';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

const categories = ['All', 'Lawn Care', 'Landscaping', 'Pruning'];

const projects = [
  {
    id: 1,
    title: 'Modern Front Garden',
    category: 'Landscaping',
    image: 'https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/641698617_1265289565699157_6671476559199472222_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=100&ig_cache_key=Mzg0NTQ2NzM3NDMxNjg3OTEzNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=AZG0DJBDCxUQ7kNvwFXrFp6&_nc_oc=AdkWvbXJVZRagpUImKUFdGkjZpkeoZn_9NiOChW2i3mX5gmPsDsTXRhT1xUK-TkHVWQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-2.fna&_nc_gid=eKiaJl99DwTLqjY1xF8VqA&_nc_ss=8&oh=00_AfwLOkjUskNlsfk1TwK8CSiGFz8jhbBkVwmu_erJNh_iEQ&oe=69BE162C',
    description: 'A complete redesign featuring clean lines, low-maintenance planting, and elegant stone pathways.'
  },
  {
    id: 2,
    title: 'Estate Lawn Restoration',
    category: 'Lawn Care',
    image: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/639886412_17851509990682610_1522214826564987898_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzg0MTg1MTEyNTQ5NDA4NTExNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4OTYwLnNkci5DMyJ9&_nc_ohc=W4r8gCL0ObsQ7kNvwHq8x0K&_nc_oc=Adkfod6qrrLxqp-3dHq7-AMLd4GLQb8bFzaMMRn7FArNzGZXju_7PVsbWPTplLZV83I&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=eKiaJl99DwTLqjY1xF8VqA&_nc_ss=8&oh=00_Afyf6BXPqs21VWSi1D0Csg6Nrt8uvbxqtJh8ogr5kbaJyA&oe=69BDFD15',
    description: 'Revitalized a struggling lawn with intensive scarification, aeration, and precise striping.'
  },
  {
    id: 3,
    title: 'Wisteria Shaping',
    category: 'Pruning',
    image: 'https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/640393103_17851122429682610_4041151308036230733_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=103&ig_cache_key=Mzg0MDQwMTA4MjcxMDg4NzcwMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5oZHIuQzMifQ%3D%3D&_nc_ohc=ajG6R3aZajIQ7kNvwGt9Un_&_nc_oc=Admxbj6uLk0NiLn1g8ssWG9_abm7YO1yh0Sfio-etDl9PrDjns1_hMWBSm9djlF6qOk&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=eKiaJl99DwTLqjY1xF8VqA&_nc_ss=8&oh=00_Afy4912KD-oqLS3ZvwGOOFVB6n1jVdE0R6HsXByEjnaXzw&oe=69BE0277',
    description: 'Expert pruning of a mature wisteria to encourage spectacular spring blooms and maintain structural integrity.'
  },
  {
    id: 4,
    title: 'Courtyard Oasis',
    category: 'Landscaping',
    image: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/631290592_17847452109682610_9204454298682480455_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzgyODg5MjQ0Njc2NDE2MDI4NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=PKz-5UHq3u8Q7kNvwF9sNth&_nc_oc=Adk0tYc8e2hozClVsybXilfdudL6wBdUlSpIPsF--eVtd4xpxPisgcQyYwPkRfc5-oo&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=eKiaJl99DwTLqjY1xF8VqA&_nc_ss=8&oh=00_AfyZ1sgDNOTYqzKV_TQJlaN3UQWcg1bSNqizFKztYqHVIw&oe=69BE1E6B',
    description: 'Transformed a small urban courtyard into a lush, private retreat with vertical planting.'
  },
  {
    id: 5,
    title: 'Formal Hedge Trimming',
    category: 'Pruning',
    image: 'https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/626206411_17846175753682610_7158174517495599144_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=108&ig_cache_key=MzgyNTIwOTU5MTUxMjM2MjMwNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5oZHIuQzMifQ%3D%3D&_nc_ohc=weTqXuoDFG4Q7kNvwG168T4&_nc_oc=Adl3TNRhMGpMFRoVv4zHBW4olDHavW1HClqI-iF9pP449T_sqVlLXr6Cw3LRWuAQCmw&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=eKiaJl99DwTLqjY1xF8VqA&_nc_ss=8&oh=00_AfwvV_zy6XOa9xENrmZfUtDJIdHiYsfLPVaZN_z8GP-pFA&oe=69BE302F',
    description: 'Creating sharp, architectural lines for a classic formal garden setting.'
  },
  {
    id: 6,
    title: 'Seasonal Color Installation',
    category: 'Landscaping',
    image: 'https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/624656244_17845606104682610_2452474294502499214_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzgyMzE5ODQ5OTk5NTczNDU4MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=5DQlg1VyGwUQ7kNvwE0A7Wc&_nc_oc=AdlrqTcTnRyyugKyfpDXHpue_fpL0UxJCJXtn-_66Mhr3zP5ATJrQUKNJDvcstNBmP4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=eKiaJl99DwTLqjY1xF8VqA&_nc_ss=8&oh=00_AfwkPc0YSdWM8j1EEdhRl5UmGJBnJwHH02vPTMNhycEn1Q&oe=69BE1E01',
    description: 'Curated planting schemes designed to provide year-round visual interest.'
  }
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(project => 
    activeCategory === 'All' ? true : project.category === activeCategory
  );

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
              Selected Works
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[7rem] font-serif font-light leading-[0.9] tracking-tight mb-8 md:mb-12">
              A gallery of <br/>
              <span className="italic text-brand-accent">transformations.</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-dark/60 leading-relaxed font-light max-w-2xl text-balance">
              Explore our portfolio of recent projects, showcasing our commitment to precision, care, and aesthetic excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          
          {/* Filter */}
          <div className="flex flex-wrap gap-4 md:gap-6 mb-16 md:mb-24 justify-center md:justify-start">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-8 py-3 rounded-full text-xs tracking-[0.2em] uppercase font-medium transition-all duration-500 ${
                  activeCategory === category 
                    ? 'bg-brand-dark text-white' 
                    : 'bg-transparent text-brand-dark/40 hover:text-brand-dark border border-brand-dark/10 hover:border-brand-dark/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24"
          >
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                key={project.id}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/5] mb-8 bg-brand-light">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform transition-transform duration-[2s] group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-dark/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>
                <div>
                  <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-[10px] block mb-4">
                    {project.category}
                  </span>
                  <h3 className="text-3xl font-serif font-light text-brand-dark mb-4 group-hover:text-brand-accent transition-colors duration-500">{project.title}</h3>
                  <p className="text-brand-dark/60 font-light text-base leading-relaxed max-w-md">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 lg:py-48 bg-brand-dark text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white" />
        </div>
        <div className="container mx-auto px-6 max-w-4xl flex flex-col items-center relative z-10">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif font-light text-white mb-12 md:mb-16 leading-tight tracking-tight">
            Inspired by <br/>
            <span className="italic text-brand-accent">our work?</span>
          </h2>
          <Link 
            to="/contact" 
            className="group relative flex items-center justify-center w-32 h-32 md:w-48 md:h-48 rounded-full bg-white text-brand-dark overflow-hidden hover:text-white transition-colors duration-700"
          >
            <div className="absolute inset-0 bg-brand-accent transform scale-y-0 origin-bottom transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-y-100" />
            <span className="relative z-10 text-xs tracking-[0.2em] uppercase font-medium flex flex-col items-center gap-2">
              Discuss Project
              <ArrowRight className="w-4 h-4 transform transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
