// Testimonials.tsx
import React, { FC } from 'react';
import { FaStar } from 'react-icons/fa';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  review: string;
  image: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Amit Sharma',
    role: 'Regular Customer',
    review:
      'Sahara Medical Store always provides genuine medicines. Their staff is very helpful and the service is quick!',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Singh',
    role: 'Satisfied Customer',
    review:
      'I trust Sahara Medical Store for all my family’s healthcare needs. The consultation service is excellent.',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
  },
  {
    id: 3,
    name: 'Rahul Verma',
    role: 'First-time Visitor',
    review:
      'Great experience! The pharmacist explained everything clearly. I will definitely come again.',
    image: 'https://randomuser.me/api/portraits/men/12.jpg',
    rating: 4,
  },
];

const Testimonials: FC = () => {
  return (
    <section className="bg-gradient-to-r from-pink-100 via-pink-200 to-purple-200 py-24">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-black mb-12">
          What Our Customers Say
        </h2>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all flex flex-col items-center text-center"
            >
              {/* Customer Image */}
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-20 h-20 rounded-full object-cover mb-4 shadow-md"
              />

              {/* Name & Role */}
              <h3 className="text-lg font-bold text-gray-800">
                {testimonial.name}
              </h3>
              <p className="text-sm text-gray-500 mb-3">{testimonial.role}</p>

              {/* Rating */}
              <div className="flex justify-center mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-600 italic">“{testimonial.review}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
