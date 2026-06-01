import { Link } from 'react-router';
import { MapPin, Phone, Mail, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <img
              src={new URL('../imports/IMG_0073-1.png', import.meta.url).href}
              alt="Shastri Associates"
              className="h-10 w-auto mb-4"
            />
            <p className="text-sm text-white/70 mb-2">
              Advocates & Legal Consultants
            </p>
            <p className="text-sm text-white/70">
              Litigation Excellence. Corporate Vision.
            </p>
          </div>

          <div>
            <h4 className="text-sm mb-4 text-[var(--brass)]">Practice Areas</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/litigation" className="hover:text-[var(--brass)] transition-colors">
                  Litigation & Dispute Resolution
                </Link>
              </li>
              <li>
                <Link to="/corporate" className="hover:text-[var(--brass)] transition-colors">
                  Corporate & Business Advisory
                </Link>
              </li>
              <li>
                <Link to="/regulatory" className="hover:text-[var(--brass)] transition-colors">
                  Regulatory & Tribunal Practice
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm mb-4 text-[var(--brass)]">About</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/about" className="hover:text-[var(--brass)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[var(--brass)] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-[var(--brass)] transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[var(--brass)] transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm mb-4 text-[var(--brass)]">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-[var(--brass)]" />
                <span>#12/5-1, 'Sai Samarth', 8th Main,<br />Chennakrishnappa Street,<br />Palace Guttahalli, Bangalore-560003</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0 text-[var(--brass)]" />
                <span>080-23367923</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0 text-[var(--brass)]" />
                <span>+91 98864 97257</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0 text-[var(--brass)]" />
                <span>sadanand@shastriassociates.com</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a
                href="https://www.linkedin.com/company/shastri-associates/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[var(--brass)] transition-colors"
                aria-label="Shastri Associates LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/sadanand-shastri-50975917/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[var(--brass)] transition-colors"
                aria-label="Advocate Sadanand Shastri LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Shastri Associates. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[var(--brass)] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[var(--brass)] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-[var(--brass)] transition-colors">
              Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
