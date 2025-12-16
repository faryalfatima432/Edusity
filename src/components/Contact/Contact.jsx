import React from 'react';
import emailjs from 'emailjs-com';
import './Contact.css';

import msg_icon from '../../assets/msg-icon.png';
import mail_icon from '../../assets/mail-icon.png';
import phone_icon from '../../assets/phone-icon.png';
import location_icon from '../../assets/location-icon.png';
import white_arrow from '../../assets/white-arrow.png';

const Contact = () => {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_e5x7dgf",
        "template_2kiva0e",
        e.target,
        "Dc1yT1knRkR27NW22"
      )
      .then(
        () => {
          alert("Message Sent Successfully!");
          e.target.reset();
        },
        (error) => {
          alert("Error sending message. Try again.");
        }
      );
  };

  return (
    <div className='container contact d-flex justify-content-between align-items-center w-100'>
      <div className="contact-col">
        <h3>Send us a message <img src={msg_icon} alt="" /></h3>
        <p>
          For any inquiries or assistance, feel free to reach out to us.
        </p>
        <ul className="list-unstyled">
          <li><img src={mail_icon} alt="" /> Contact@edusity@gmail.com</li>
          <li><img src={phone_icon} alt="" /> +923237386479</li>
          <li><img src={location_icon} alt="" /> Street 4 Sector A Fasial Town Lahore</li>
        </ul>
      </div>

      <div className="contact-col" id='form'>
        <form className='form' onSubmit={sendEmail}>
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Full name" required />

          <label>Your Email</label>
          <input type="email" name="email" placeholder="Email" required />

          <label>Subject</label>
          <input type="text" name="subject" placeholder="Subject" required />

          <label>Your Message</label>
          <textarea name="message" rows="6" placeholder="Message..." required></textarea>

          <button className="btn butn btn-primary" type="submit">
            Send Message <img src={white_arrow} alt="" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
