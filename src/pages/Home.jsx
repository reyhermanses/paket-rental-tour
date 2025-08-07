import React from 'react'
import Hero from '../components/Hero'
import CarRental from '../components/CarRental'
import TourPackages from '../components/TourPackages'
import WhyChooseUs from '../components/WhyChooseUs'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'

const Home = () => {
  return (
    <div>
      <Hero />
      <CarRental />
      <TourPackages />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
    </div>
  )
}

export default Home
