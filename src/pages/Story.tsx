import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Story() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="bg-brand-ivory min-h-screen pt-20">
      {/* Hero */}
      <div ref={heroRef} className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-brand-espresso/20 z-10" />
          <img
            src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=2000"
            alt="Café interior"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-20 h-full flex items-center justify-center text-center px-6"
        >
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-serif text-brand-ivory mb-6"
            >
              More than coffee.<br />A place to pause.
            </motion.h1>
          </div>
        </motion.div>
      </div>

      {/* Story Sections */}
      <div className="container mx-auto px-6 lg:px-12 py-24 md:py-32">
        {/* Section 1 */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-brand-espresso mb-6">Our Beginnings</h2>
            <div className="space-y-6 text-brand-gray leading-relaxed">
              <p>
                Cozy Café started with a simple idea: to create a space that feels like an extension of your own living room. A place where the rush of the city fades away, replaced by the comforting hum of conversation and the rich aroma of roasting coffee.
              </p>
              <p>
                Founded in 2018, we spent our first year traveling to small farms, learning about the delicate process of cultivating the perfect bean. That same dedication to craft is what you'll find in every cup we serve today.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 aspect-[4/5] overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800"
              alt="Coffee beans"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Section 2 */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="aspect-[4/5] overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=800"
              alt="Barista"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-brand-espresso mb-6">Our Philosophy</h2>
            <div className="space-y-6 text-brand-gray leading-relaxed">
              <p>
                We believe in slowness. In taking the time to do things right. Our pastries are baked fresh every morning, our syrups are made in-house, and our baristas are trained to extract the very best from every roast.
              </p>
              <p>
                But more than the coffee, we believe in community. We are proud to be a gathering place for artists, writers, friends, and neighbors.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-brand-beige/30 py-32 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-brand-espresso mb-8">Come experience it for yourself.</h2>
          <Link
            to="/visit"
            className="inline-block bg-brand-espresso text-brand-ivory px-10 py-4 rounded-full text-sm tracking-wider uppercase hover:bg-brand-terracotta transition-colors"
          >
            Visit Us
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
