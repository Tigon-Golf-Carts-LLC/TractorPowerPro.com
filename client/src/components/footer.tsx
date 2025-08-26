import { Link } from "wouter";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import logoImage from "@assets/Tractor Power Pro (2)_1756212554806.png";

export default function Footer() {
  return (
    <footer className="bg-white text-brand-dark py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div>
              <img 
                src={logoImage} 
                alt="Tractor Power Pro" 
                className="h-20 w-auto"
              />
              <p className="text-gray-600 text-sm">Equipment Specialists</p>
            </div>
            <p className="text-gray-600 mb-6">
              Your trusted partner for small and mid-size equipment solutions. Quality
              equipment, professional service, competitive rates.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors"
                data-testid="facebook-link"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors"
                data-testid="instagram-link"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors"
                data-testid="linkedin-link"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-6">Equipment</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/skid-steers"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-skid-steers-link"
                >
                  Skid Steer Loaders
                </Link>
              </li>
              <li>
                <Link
                  href="/backhoes"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-backhoes-link"
                >
                  Backhoe Loaders
                </Link>
              </li>
              <li>
                <Link
                  href="/equipment"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-mini-excavators-link"
                >
                  Mini Excavators
                </Link>
              </li>
              <li>
                <Link
                  href="/equipment"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-attachments-link"
                >
                  Attachments
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/equipment"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-rental-link"
                >
                  Equipment Rental
                </Link>
              </li>
              <li>
                <Link
                  href="/equipment"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-sales-link"
                >
                  Equipment Sales
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-maintenance-link"
                >
                  Maintenance
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-delivery-link"
                >
                  Delivery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-6">Contact</h4>
            <ul className="space-y-3">
              <li className="text-gray-600">1234 Industrial Way</li>
              <li className="text-gray-600">Equipment City, ST 12345</li>
              <li>
                <a
                  href="tel:555-872-2867"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-phone-link"
                >
                  555-TRACTOR
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@tractorpowerpro.com"
                  className="text-gray-600 hover:text-brand-orange transition-colors"
                  data-testid="footer-email-link"
                >
                  info@tractorpowerpro.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            © 2024 Tractor Power Pro. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a
              href="#"
              className="text-gray-600 hover:text-brand-orange transition-colors"
              data-testid="privacy-policy-link"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-brand-orange transition-colors"
              data-testid="terms-service-link"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-brand-orange transition-colors"
              data-testid="sitemap-link"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
