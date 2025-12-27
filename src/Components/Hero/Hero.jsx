import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>We Ensure better Education fora better World</h1>
        <p>A paragraph is a short collection of well-organized sentences which revolve around a single theme and is coherent. A good paragraph expresses everything it has to say briefly.</p>
        <button className='btn'>Explore More <img src={dark_arrow} alt=''/></button>
        </div>
                
    </div>
  )
}

export default Hero
