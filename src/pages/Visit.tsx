import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export default function Visit() {
  return (
    <div className="bg-brand-ivory min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif text-brand-espresso mb-6"
          >
            Find Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-brand-gray text-lg"
          >
            We're located in the heart of the historic district. Stop by for a coffee, stay for the atmosphere.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-12"
          >
            <div className="flex gap-6">
              <div className="text-brand-terracotta shrink-0">
                <MapPin size={32} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-2xl font-serif text-brand-espresso mb-2">Location</h3>
                <p className="text-brand-gray leading-relaxed">
                  123 Coffee Lane<br />
                  Portland, OR 97204
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-sm tracking-widest uppercase text-brand-terracotta hover:text-brand-espresso transition-colors group"
                >
                  Get Directions
                  <span className="block w-full h-[1px] bg-brand-terracotta group-hover:bg-brand-espresso transition-colors" />
                </a>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="text-brand-terracotta shrink-0">
                <Clock size={32} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-2xl font-serif text-brand-espresso mb-2">Hours</h3>
                <ul className="text-brand-gray space-y-2">
                  <li className="flex justify-between w-48">
                    <span>Monday - Friday</span>
                    <span>7am - 6pm</span>
                  </li>
                  <li className="flex justify-between w-48">
                    <span>Saturday - Sunday</span>
                    <span>8am - 5pm</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="text-brand-terracotta shrink-0">
                <Phone size={32} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-2xl font-serif text-brand-espresso mb-2">Contact</h3>
                <p className="text-brand-gray mb-1">(555) 123-4567</p>
                <p className="text-brand-gray">hello@cozycafe.com</p>
              </div>
            </div>

            <div className="pt-8 border-t border-brand-beige/50">
              <h4 className="font-serif text-xl text-brand-espresso mb-4">Parking & Accessibility</h4>
              <p className="text-brand-gray text-sm leading-relaxed">
                Street parking is available on Coffee Lane. A public parking garage is located one block east. Our café is fully wheelchair accessible, including restrooms.
              </p>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="h-[500px] bg-brand-beige/30 relative overflow-hidden rounded-sm"
          >
            {/* Placeholder for Map - In a real template, use an iframe or map component */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11181.901436230051!2d-122.68218965!3d45.5152317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54950a0f8b883391%3A0xc3b832b4ab5f2d01!2sDowntown%2C%20Portland%2C%20OR!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 opacity-90"
              title="Café Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
