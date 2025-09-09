// Services.jsx
import React from 'react';
import {
  FaPills,
  FaStethoscope,
  FaHeartbeat,
  FaPhoneAlt,
} from 'react-icons/fa';

const services = [
  {
    icon: <FaPills className="text-pink-500 w-12 h-12 mb-4" />,
    title: 'Medicines',
    description: 'Wide range of quality medicines for all your health needs.',
  },
  {
    icon: <FaStethoscope className="text-pink-500 w-12 h-12 mb-4" />,
    title: 'Online Consultation',
    description: 'Get expert advice from experienced doctors online.',
  },
  {
    icon: <FaHeartbeat className="text-pink-500 w-12 h-12 mb-4" />,
    title: 'Health Products',
    description: 'Premium healthcare products to keep you fit and healthy.',
  },
  {
    icon: <FaPhoneAlt className="text-pink-500 w-12 h-12 mb-4" />,
    title: '24/7 Support',
    description: 'Our customer support is available round the clock.',
  },
];

const Services = () => {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-gray-800">
          Our Services
        </h2>
        <p className="text-gray-600 mb-12">
          We provide quality healthcare services to keep you and your family
          healthy.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-pink-100 to-pink-200 rounded-xl p-8 shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              {service.icon}
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
