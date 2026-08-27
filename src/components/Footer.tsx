import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-espresso text-brand-beige py-16 lg:py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-serif font-semibold text-brand-ivory inline-block">
              Cozy Café
            </Link>
            <p className="text-brand-beige/80 text-sm leading-relaxed max-w-xs">
              A place for slow mornings, good coffee, and warm moments. Your neighborhood sanctuary.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-brand-ivory font-serif text-xl mb-6">Navigation</h4>
            <ul className="space-y-3">
              {['Home', 'Menu', 'Story', 'Gallery', 'Visit', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-brand-beige/80 hover:text-brand-terracotta transition-colors text-sm tracking-wide"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-brand-ivory font-serif text-xl mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-brand-beige/80">
              <li>123 Coffee Lane</li>
              <li>Portland, OR 97204</li>
              <li className="pt-2">hello@cozycafe.com</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="text-brand-ivory font-serif text-xl mb-6">Hours</h4>
            <ul className="space-y-3 text-sm text-brand-beige/80 mb-8">
              <li>Mon - Fri: 7am - 6pm</li>
              <li>Sat - Sun: 8am - 5pm</li>
            </ul>

            <div className="flex gap-4">
              <a href="#" className="text-brand-beige/80 hover:text-brand-terracotta transition-colors">
                Instagram
              </a>
              <a href="#" className="text-brand-beige/80 hover:text-brand-terracotta transition-colors">
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-brand-beige/20 text-center text-brand-beige/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Cozy Café. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
