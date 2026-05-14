import React from 'react'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Welcome to <span>TeamTom</span></h1>
        <p>We build beautiful websites that help your business grow and succeed online.</p>
        <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
          Learn More
        </button>
      </div>
    </section>
  )
}

export default Hero