'use client';
import React, { FC, FormEvent } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact: FC = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Message sent! (Integrate backend API here)');
  };

  return (
    <section className="bg-gradient-to-r from-pink-200 via-pink-300 to-purple-300 py-24">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-black text-center">
          Contact Us
        </h2>
        <p className="text-black text-center mb-12 text-lg md:text-xl">
          Have questions or need consultation? Reach out to us and our medical
          staff will assist you.
        </p>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all">
              <FaPhoneAlt className="text-pink-500 w-6 h-6" />
              <span className="text-black font-semibold">+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all">
              <FaEnvelope className="text-pink-500 w-6 h-6" />
              <span className="text-black font-semibold">
                info@saharameds.com
              </span>
            </div>
            <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all">
              <FaMapMarkerAlt className="text-pink-500 w-6 h-6" />
              <span className="text-black font-semibold">
                Kandela, Kairana, Uttar Pradesh, India
              </span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3 bg-white rounded-xl p-8 shadow-lg">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Phone Number"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              ></textarea>
              <button
                type="submit"
                className="bg-pink-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-pink-600 transition-all"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Dummy Google Maps Embed (New Delhi) */}
        <div className="mt-12 rounded-xl overflow-hidden shadow-lg">
          <iframe
            title="Dummy Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.5070646276!2d77.06889962324236!3d28.527280343136987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd7aeeaaaaab%3A0x2a02b3c6b11a8d3!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1694265000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
