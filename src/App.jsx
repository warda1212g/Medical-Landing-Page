import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Rating from './components/Rating'
import NewsLetter from './components/NewsLetter'
import Footer from './components/Footer'

const App = () => {


  return (
    <div>
        <Navbar />
        <Hero />
        <About />
        <Work />
        <Rating />
        <NewsLetter />
        <Footer />

    </div>
  )
}

export default App