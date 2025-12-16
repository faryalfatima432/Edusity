import React from 'react'
import './Hero.css'
import darkArrow from '../../assets/dark-arrow.png'

function Hero() {
  return (
    <div className="container-fluid hero d-flex flex-column justify-content-center align-items-center text-center">
      <div className="hero-text">
        <h1 className="fs-1 fw-semibold">
          We Ensure better education for a better world
        </h1>

        <p className="fs-5 w-100">
          Edusity is an online learning platform that offers a wide range of 
          courses and programs to help students achieve their academic and career goals.
        </p>

        <button className="btn btn-light btn-lg butn">
          Explore More <img src={darkArrow} alt="" />
        </button>
      </div>
    </div>
  )
}

export default Hero
