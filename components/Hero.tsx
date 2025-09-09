// Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-pink-300 via-pink-400 to-purple-400 text-white">
      <div className="container mx-auto px-6 py-24 flex flex-col-reverse md:flex-row items-center justify-between">
        {/* Text Section */}
        <div className="md:w-1/2 text-center md:text-left animate-fadeInLeft">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Sahara Medical Store <br />
            <span className="text-yellow-300">Your Trusted Pharmacy</span>
          </h1>
          <p className="text-lg md:text-xl mb-6 text-gray-100">
            Quality medicines, healthcare products, and expert advice by
            experienced doctors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#shop"
              className="bg-white text-pink-600 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
            >
              Explore More
            </a>
            <a
              href="#consult"
              className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-pink-600 transform hover:scale-105 transition-all duration-300"
            >
              Call Us
            </a>
          </div>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 mb-10 md:mb-0 animate-fadeInUp">
          <img
            src="https://lh3.googleusercontent.com/gps-cs-s/AC9h4nqzT4UMTtQXDnf4sqEPG6kkvKmJqK2smUEBbUYFyrOGeOAK6GbrCEjEX8UQDv60I5nJ8rZ7B-anDIOnrbvyagNLk5qnVCgQytDKLICpinrgqwUPrx-4CjEIZ2DCNYgelFFkyFL5DA=w426-h240-k-no"
            alt="Medical Shop"
            className="w-full rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
