import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Programs from "./components/Programs/Program";
import Title from "./components/Title/Title";
import About from "./components/About/About";
import Campus from "./components/Campus/Campus";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className="con">
        <Title subtitle='OUR PROGRAM' title='What are offer'/>
        <Programs />
        <About />
        <Title subtitle='GALLERY' title='Campus Photos'/>
        <Campus />
        <Title subtitle='TESTIMONIALS' title='What students say'/>
        <Testimonials /> 
        <Title subtitle='CONTACT US' title='Get in Tech'/>
        <Contact  />
        <Footer />
      </div>
      
    </div>
  );
}

export default App;

