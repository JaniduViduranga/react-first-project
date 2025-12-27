import React, { useState } from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "b2057c49-3041-40c5-91f1-3df81e865f3b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
    event.target.reset();
  };


  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us a Message<img src={msg_icon} alt=''/></h3>
            <p>A paragraph is a short collection of well-organized sentences which revolve around a single theme and is coherent. A good paragraph expresses everything it has to say briefly.</p>
            <ul>
                <li><img src={mail_icon} alt=''/>janiduviduranga78@gmail.com</li>
                <li><img src={phone_icon} alt=''/>+94 71-740-1557</li>
                <li><img src={location_icon} alt=''/>Isuru Sewana<br/> Thalagahagedara,<br/> Kahataruppa,<br/> Badulla</li>
            </ul>
        </div>
        <div className="contact-col">
            <form onSubmit={onSubmit}>
                <lable>Your Name</lable>
                <input type='text' name='name' placeholder='Enter Your Name' required/>
                <lable>Your Phone Number</lable>
                <input type='tel' name='phone' placeholder='Enter your Mobile Number' required />
                <lable>Write Your Message</lable>
                <textarea name='message' rows='6' placeholder='Enter Your Message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit Now <img src={white_arrow} alt=''/></button>
            </form>
            <span>{result}</span>
        </div>
      
    </div>
  )
}

export default Contact
