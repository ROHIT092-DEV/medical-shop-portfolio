import AboutUs from '@/components/AboutUs';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Image from 'next/image';

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <AboutUs />
      <Contact />
      <Testimonials />
      <Footer />
    </div>
  );
}
