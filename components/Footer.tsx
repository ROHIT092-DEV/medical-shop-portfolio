// Footer.tsx
import React, { FC } from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { MdLocationOn, MdEmail, MdPhone } from 'react-icons/md';

const Footer: FC = () => {
  return (
    <footer className="bg-gradient-to-r from-pink-200 via-pink-300 to-purple-300 text-gray-800 pt-12 pb-6 mt-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Column 1 - About */}
        <div>
          <h3 className="text-xl font-bold mb-4">Sahara Medical Agency</h3>
          <p className="text-sm leading-relaxed">
            We are committed to providing genuine medicines, healthcare
            products, and professional consultation services. Your health is our
            top priority.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-purple-700">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-purple-700">
                About Us
              </a>
            </li>
            <li>
              <a href="/services" className="hover:text-purple-700">
                Services
              </a>
            </li>
            <li>
              <a href="/testimonials" className="hover:text-purple-700">
                Testimonials
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-purple-700">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 - Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MdLocationOn className="text-purple-700" />
              <span>Varanasi, Uttar Pradesh, India</span>
            </li>
            <li className="flex items-center gap-2">
              <MdPhone className="text-purple-700" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2">
              <MdEmail className="text-purple-700" />
              <span>sahara.medical@email.com</span>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-purple-700 text-lg">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-purple-700 text-lg">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-purple-700 text-lg">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-purple-700 text-lg">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center mt-12 text-sm border-t border-gray-300 pt-4">
        © {new Date().getFullYear()} Sahara Medical Agency. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
