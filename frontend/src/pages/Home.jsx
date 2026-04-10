import React from 'react'
import Hero from '../components/Hero.jsx'
import Navbar from '../components/Navbar.jsx'
import Destinations from '../components/Destinations.jsx'
import Subscribe from '../components/Subscribe.jsx'
import Packages from '../components/Packages.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Footer from '../components/Footer.jsx'
import Services from '../components/Services.jsx'
import FAQ from '../components/FAQ.jsx'
import Gallery from '../components/Gallery.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Trusted from '../components/Trusted.jsx'
import AboutUs from '../components/AboutUs.jsx'
const Home = () => {
  return (
    <div>

     <Navbar/>

    <Hero />

     <Destinations />

     <AboutUs />

      <Subscribe />

      <Packages />

      <Services />
      <FAQ />
       <Gallery />

       <WhyChooseUs />

       <Trusted />
      <Testimonials />

      <Footer />

    </div>
  )
}

export default Home