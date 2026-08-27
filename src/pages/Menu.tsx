import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const categories = ['Coffee', 'Tea', 'Breakfast', 'Pastries'];

const menuItems = {
  Coffee: [
    { name: 'Espresso', description: 'Double shot of our seasonal blend.', price: '$3.50' },
    { name: 'Americano', description: 'Espresso over hot water.', price: '$4.00' },
    { name: 'Macchiato', description: 'Espresso with a dash of textured milk.', price: '$4.25' },
    { name: 'Cappuccino', description: 'Equal parts espresso, steamed milk, and foam.', price: '$4.50' },
    { name: 'Latte', description: 'Espresso with steamed milk and a light layer of foam.', price: '$5.00' },
    { name: 'Pour Over', description: 'Single-origin beans brewed to order.', price: '$5.50' },
    { name: 'Cold Brew', description: 'Slow-steeped for 18 hours, served over ice.', price: '$5.00' },
  ],
  Tea: [
    { name: 'Matcha Latte', description: 'Ceremonial grade matcha with oat milk.', price: '$6.00', tag: 'Vegan' },
    { name: 'Chai Latte', description: 'Spiced black tea with steamed milk.', price: '$5.50' },
    { name: 'Earl Grey', description: 'Black tea with bergamot.', price: '$4.00' },
    { name: 'Sencha Green', description: 'Japanese green tea, steamed and rolled.', price: '$4.50' },
    { name: 'Peppermint', description: 'Caffeine-free herbal infusion.', price: '$4.00' },
  ],
  Breakfast: [
    { name: 'Avocado Toast', description: 'Sourdough, pickled onions, chili flakes.', price: '$12.00', tag: 'Vegan' },
    { name: 'Breakfast Sandwich', description: 'Egg, cheddar, and bacon on a brioche bun.', price: '$9.50' },
    { name: 'Granola Bowl', description: 'House-made granola, Greek yogurt, seasonal berries, honey.', price: '$10.00', tag: 'Vegetarian' },
    { name: 'Smoked Salmon Bagel', description: 'Everything bagel, cream cheese, capers, dill.', price: '$14.00' },
  ],
  Pastries: [
    { name: 'Butter Croissant', description: 'Classic flaky, buttery pastry.', price: '$4.50' },
    { name: 'Almond Croissant', description: 'Twice-baked with almond frangipane.', price: '$5.50' },
    { name: 'Pain au Chocolat', description: 'Croissant dough with dark chocolate.', price: '$5.00' },
    { name: 'Blueberry Muffin', description: 'Loaded with wild blueberries and a streusel top.', price: '$4.25' },
    { name: 'Vegan Banana Bread', description: 'Moist and sweet, topped with walnuts.', price: '$4.00', tag: 'Vegan' },
  ],
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <div className="bg-brand-ivory min-h-screen pt-32 pb-24">
      {/* Header */}
      <div className="container mx-auto px-6 lg:px-12 mb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-serif text-brand-espresso mb-6"
        >
          Our Menu
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-brand-gray max-w-lg mx-auto"
        >
          Thoughtfully sourced, carefully prepared. We rotate our single-origin coffees monthly.
        </motion.p>
      </div>

      {/* Category Navigation (Sticky on Mobile) */}
      <div className="sticky top-20 z-30 bg-brand-ivory/95 backdrop-blur-sm py-4 border-b border-brand-beige/30 mb-12">
        <div className="container mx-auto px-6 lg:px-12 flex overflow-x-auto hide-scrollbar gap-8 justify-start md:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap text-sm tracking-widest uppercase pb-2 transition-colors relative ${
                activeCategory === category ? 'text-brand-terracotta' : 'text-brand-espresso/60 hover:text-brand-espresso'
              }`}
            >
              {category}
              {activeCategory === category && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-terracotta"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl min-h-[50vh]">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-x-16 gap-y-10"
        >
          {(menuItems as any)[activeCategory].map((item: any, index: number) => (
            <div key={item.name} className="group border-b border-brand-beige/20 pb-6">
              <div className="flex justify-between items-baseline mb-2 gap-4">
                <h3 className="text-xl font-serif text-brand-espresso">
                  {item.name}
                  {item.tag && (
                    <span className="ml-3 inline-block bg-brand-beige/50 text-brand-espresso text-[10px] px-2 py-0.5 uppercase tracking-wider align-middle rounded-sm">
                      {item.tag}
                    </span>
                  )}
                </h3>
                <span className="font-sans text-brand-espresso/80 shrink-0">{item.price}</span>
              </div>
              <p className="text-brand-gray/80 text-sm leading-relaxed pr-8">{item.description}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Final CTA */}
      <div className="mt-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-brand-gray mb-8">See something you like?</p>
          <Link
            to="/contact"
            className="inline-block bg-brand-espresso text-brand-ivory px-10 py-4 rounded-full text-sm tracking-wider uppercase hover:bg-brand-terracotta transition-colors"
          >
            Reserve a Table
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
