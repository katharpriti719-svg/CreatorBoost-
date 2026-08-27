import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const featuredItems = [
  {
    name: 'Pour Over',
    description: 'Single-origin beans brewed to perfection.',
    price: '$5.50',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Avocado Toast',
    description: 'Sourdough, pickled onions, chili flakes.',
    price: '$12.00',
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&q=80&w=800',
    tag: 'Vegan',
  },
  {
    name: 'Matcha Latte',
    description: 'Ceremonial grade matcha with oat milk.',
    price: '$6.00',
    image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const experienceRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const { scrollYProgress: experienceScroll } = useScroll({
    target: experienceRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(heroScroll, [0, 1], ['0%', '50%']);
  const opacity1 = useTransform(heroScroll, [0, 0.8], [1, 0]);
  const scale1 = useTransform(heroScroll, [0, 1], [1, 1.1]);

  const y2 = useTransform(experienceScroll, [0, 1], ['-20%', '20%']);

  return (
    <div className="bg-brand-ivory min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ y: y1, scale: scale1 }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-brand-espresso/40 z-10" />
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000"
            alt="Cozy Café Interior"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          style={{ opacity: opacity1 }}
          className="relative z-20 text-center text-brand-ivory px-6 max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="uppercase tracking-[0.3em] text-sm mb-6 block"
          >
            Artisan Coffee & Kitchen
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight"
          >
            Slow mornings.<br />Good coffee.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl font-sans mb-10 max-w-lg mx-auto text-brand-beige"
          >
            A neighborhood sanctuary for thoughtful food, exceptional coffee, and moments of pause.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
          >
            <Link
              to="/menu"
              className="bg-brand-ivory text-brand-espresso px-8 py-4 rounded-full text-sm tracking-wider uppercase hover:bg-brand-terracotta hover:text-brand-ivory transition-colors w-full sm:w-auto text-center"
            >
              Explore Menu
            </Link>
            <Link
              to="/visit"
              className="border border-brand-ivory text-brand-ivory px-8 py-4 rounded-full text-sm tracking-wider uppercase hover:bg-brand-ivory hover:text-brand-espresso transition-colors w-full sm:w-auto text-center"
            >
              Visit Us
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-brand-ivory/70">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-brand-ivory/50"
          />
        </motion.div>
      </section>

      {/* About Preview */}
      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=1200"
                alt="Barista making coffee"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-1/2 aspect-square border border-brand-sage -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-md"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-brand-espresso">
              Made for slow moments.
            </h2>
            <p className="text-brand-gray mb-8 leading-relaxed">
              We believe that the best things in life take time. From our carefully sourced beans to our freshly baked pastries, everything we serve is crafted with intention and care. Step inside, find a quiet corner, and stay a while.
            </p>
            <Link
              to="/story"
              className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-brand-terracotta hover:text-brand-espresso transition-colors group"
            >
              Our Story
              <span className="block w-8 h-[1px] bg-brand-terracotta group-hover:bg-brand-espresso transition-colors group-hover:w-12" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 bg-brand-beige/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif text-brand-espresso">Taste the craft.</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-brand-espresso hover:text-brand-terracotta transition-colors group"
              >
                View Full Menu
                <span className="block w-8 h-[1px] bg-brand-espresso group-hover:bg-brand-terracotta transition-colors group-hover:w-12" />
              </Link>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute top-4 right-4 bg-brand-ivory text-brand-espresso text-xs px-3 py-1 uppercase tracking-wider">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-brand-espresso">{item.name}</h3>
                  <span className="font-sans text-brand-gray">{item.price}</span>
                </div>
                <p className="text-brand-gray/80 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section (Parallax Video/Image) */}
      <section ref={experienceRef} className="h-[80vh] w-full overflow-hidden relative flex items-center justify-center">
        <motion.div style={{ y: y2 }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <div className="absolute inset-0 bg-brand-espresso/30 z-10" />
          <img
            src="https://images.unsplash.com/photo-1495474472207-464a8d41028e?auto=format&fit=crop&q=80&w=2000"
            alt="Coffee pouring"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Visit Preview */}
      <section className="py-24 px-6 lg:px-12 max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-serif text-brand-espresso mb-12"
        >
          Your table is waiting.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <Link
            to="/contact"
            className="bg-brand-espresso text-brand-ivory px-10 py-5 rounded-full text-sm tracking-wider uppercase hover:bg-brand-terracotta transition-colors"
          >
            Reserve a Table
          </Link>
          <Link
            to="/visit"
            className="bg-transparent border border-brand-espresso text-brand-espresso px-10 py-5 rounded-full text-sm tracking-wider uppercase hover:bg-brand-espresso hover:text-brand-ivory transition-colors"
          >
            Get Directions
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
