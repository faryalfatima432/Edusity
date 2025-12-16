import React from 'react'
import './About.css'
import aboutImg from '../../assets/about.png'
import playIcon from '../../assets/play-icon.png'

const About = () => {
  return (
    <div className='container-fluid about d-flex justify-content-between align-items-center '>
        <div className="left">
            <img src={aboutImg} alt="no image" className='aboutImg w-100 rounded'/>
            <img src={playIcon} alt="no image" className='playIcon'/>
        </div>
        <div className="right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>
                Edusity is a modern Learning Management System (LMS) designed to enhance the learning experience for students, educators, and administrators. Our platform provides a centralized hub where users can access courses, track academic progress, interact with instructors, and manage educational resources efficiently.
            </p>
            {/* <p>
                Built with a focus on flexibility, accessibility, and innovation, Edusity ensures that learning is seamless and engaging. Students can explore a wide range of programs and courses, while faculty members can easily create and manage content and assignments.
            </p> */}
            <p>
                Our mission is to empower learners and educators a like, creating an inclusive digital environment that supports academic success. With Edusity, education becomes more accessible, interactive, and effective—anytime, anywhere.
            </p>
        </div>
      
    </div>
  )
}

export default About
