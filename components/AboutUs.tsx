// AboutUs.jsx
import React from 'react';
import { FaUserMd, FaAward, FaClinicMedical } from 'react-icons/fa';

const staff = [
  {
    name: 'Dr. Asha Sharma',
    role: 'Chief Pharmacist',
    img: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Dr. Ramesh Patel',
    role: 'Senior Consultant',
    img: 'https://images.unsplash.com/photo-1603415526960-f60c4a7f4c2b?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Dr. Priya Singh',
    role: 'Medical Advisor',
    img: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=401&q=80',
  },
];

const AboutUs = () => {
  return (
    <section className="bg-gradient-to-r from-pink-200 via-pink-300 to-purple-300 py-24">
      <div className="container mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-black">
          About Sahara Medical Store
        </h2>
        <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto text-black">
          At Sahara Medical Store, we provide quality medicines, healthcare
          products, and expert advice from experienced doctors. Our mission is
          to keep you and your family healthy and safe.
        </p>

        {/* Features / Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-lg transform hover:scale-105 transition-all duration-300 text-center">
            <FaUserMd className="text-pink-500 w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2 text-black">
              Experienced Doctors
            </h3>
            <p className="text-black">
              Our certified doctors provide professional medical advice and
              consultations.
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg transform hover:scale-105 transition-all duration-300 text-center">
            <FaAward className="text-pink-500 w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2 text-black">
              Trusted & Certified
            </h3>
            <p className="text-black">
              We maintain high standards for medicines and services, ensuring
              safety and reliability.
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg transform hover:scale-105 transition-all duration-300 text-center">
            <FaClinicMedical className="text-pink-500 w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2 text-black">
              Modern Pharmacy
            </h3>
            <p className="text-black">
              Our store is equipped with modern facilities to provide a seamless
              healthcare experience.
            </p>
          </div>
        </div>

        {/* Staff Section */}
        <h3 className="text-3xl md:text-4xl font-bold mb-8 text-black">
          Meet Our Medical Staff
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {staff.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-lg"
              />
              <h4 className="text-xl font-bold text-black">{member.name}</h4>
              <p className="text-black">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
