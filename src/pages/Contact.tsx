import { PageTransition } from '../components/PageTransition';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Leaf } from 'lucide-react';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', phone: '', service: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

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
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[7rem] font-serif font-light leading-[0.9] tracking-tight mb-8 md:mb-12">
              Let's discuss your <br/>
              <span className="italic text-brand-accent">vision.</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-dark/60 leading-relaxed font-light max-w-2xl text-balance">
              Whether you're looking for ongoing maintenance or a complete garden transformation, our team is ready to bring your ideas to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-1/3"
            >
              <div className="sticky top-32 space-y-20">
                <div>
                  <h3 className="text-xs font-sans tracking-[0.2em] uppercase text-brand-dark mb-8">Contact Details</h3>
                  <div className="space-y-6 text-brand-dark/60 font-light text-base md:text-lg">
                    <p>
                      <a href="tel:02012345678" className="hover:text-brand-accent transition-colors duration-300">020 1234 5678</a>
                    </p>
                    <p>
                      <a href="mailto:hello@sezersgardens.co.uk" className="hover:text-brand-accent transition-colors duration-300 break-all">hello@sezersgardens.co.uk</a>
                    </p>
                    <p className="pt-4 leading-relaxed">
                      123 Gardenia Avenue<br />
                      Chelsea, London<br />
                      SW3 4AB
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-sans tracking-[0.2em] uppercase text-brand-dark mb-8">Business Hours</h3>
                  <div className="space-y-4 text-brand-dark/60 font-light">
                    <div className="flex justify-between border-b border-brand-dark/10 pb-4">
                      <span>Monday - Friday</span>
                      <span>8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between border-b border-brand-dark/10 pb-4">
                      <span>Saturday</span>
                      <span>9:00 AM - 2:00 PM</span>
                    </div>
                    <div className="flex justify-between pb-4">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="w-full lg:w-2/3"
            >
              {isSubmitted ? (
                <div className="bg-brand-light p-16 text-center h-full flex flex-col justify-center items-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-8 text-brand-accent text-3xl shadow-sm">
                    ✓
                  </div>
                  <h3 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-brand-dark mb-6">Thank you.</h3>
                  <p className="text-brand-dark/60 font-light text-base md:text-lg max-w-md mx-auto">
                    We have received your inquiry and will be in touch shortly to discuss your project.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-12 text-xs tracking-[0.2em] uppercase font-medium text-brand-accent hover:text-brand-dark transition-colors duration-300"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-4 relative group">
                      <label htmlFor="name" className="text-xs font-sans tracking-[0.2em] uppercase text-brand-dark/40 transition-colors group-focus-within:text-brand-accent">Full Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors placeholder-brand-dark/20 font-light text-base md:text-lg"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-4 relative group">
                      <label htmlFor="email" className="text-xs font-sans tracking-[0.2em] uppercase text-brand-dark/40 transition-colors group-focus-within:text-brand-accent">Email Address</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors placeholder-brand-dark/20 font-light text-base md:text-lg"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-4 relative group">
                      <label htmlFor="phone" className="text-xs font-sans tracking-[0.2em] uppercase text-brand-dark/40 transition-colors group-focus-within:text-brand-accent">Phone Number</label>
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors placeholder-brand-dark/20 font-light text-base md:text-lg"
                        placeholder="Optional"
                      />
                    </div>
                    <div className="space-y-4 relative group">
                      <label htmlFor="service" className="text-xs font-sans tracking-[0.2em] uppercase text-brand-dark/40 transition-colors group-focus-within:text-brand-accent">Service Required</label>
                      <select 
                        id="service"
                        name="service"
                        required
                        value={formState.service}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors font-light text-base md:text-lg appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select a service</option>
                        <option value="lawn-care">Lawn Care</option>
                        <option value="maintenance">Garden Maintenance</option>
                        <option value="pruning">Pruning & Plant Care</option>
                        <option value="landscaping">Landscaping</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 relative group">
                    <label htmlFor="message" className="text-xs font-sans tracking-[0.2em] uppercase text-brand-dark/40 transition-colors group-focus-within:text-brand-accent">Project Details</label>
                    <textarea 
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors placeholder-brand-dark/20 font-light text-base md:text-lg resize-none"
                      placeholder="Tell us about your garden and what you're looking to achieve..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="group relative overflow-hidden w-full md:w-auto px-16 py-6 bg-brand-dark text-white text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-500 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <div className="absolute inset-0 bg-brand-accent transform scale-x-0 origin-left transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-x-100" />
                    <span className="relative z-10">
                      {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
                    </span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
