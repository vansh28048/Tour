import React from "react";
import "../App.css";
import { FaPhone } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { FaPlaneDeparture } from "react-icons/fa6";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-col"> 
          <h3>Jingle Holiday Bazar</h3>
          <ul className="zoomtxt">
            <li><FaPlaneDeparture /> Travel with us from here to any where...</li>
            <li><FaPhone />  Phone: +91 8506922777 / +91 8506944777</li>
            <li> <IoMdMail /> jingleholidaybazar@gmail.com</li>
            <li><IoMdMail />  thejingleholidaybazar@gmail.com</li>
            <li><FaPhone />  24/7 Dedicated Customer Support</li>
          </ul>
        </div> 
        
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="social-links"> 
            <li>{">"}  Home</li>
            <li>{">"}  About Us</li>
            <li>{">"}  Blog List</li>
            <li>{">"}  Destination</li>
            <li>{">"}  Hotels</li>
            <li>{">"}  Gallery</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Destinations</h3>
          <ul className="social-links">
            <li>{">"}  Uttarakhand</li>
            <li>{">"}  Mumbai</li>
            <li>{">"}  Ladakh</li>
            <li>{">"}  Meghalaya</li>
            <li>{">"}  North East india</li>
            <li>{">"}  rajasthan</li>
          </ul>
        </div>

       
        <div className="footer-col">
          <h3>International Packages</h3>
          <ul className="social-links">
            <li>{">"}  Maldives</li>
            <li>{">"}  Singapore</li>
            <li>{">"}  Switzerland</li>
            <li>{">"}  Saudi Arabia</li>
            <li>{">"}  Thailand</li>
            <li>{">"}  Dubai</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Yatra</h3>
          <ul className="social-links">
            <li> {">"}   Mata Vaishno</li>
            <li>{">"}  Kedarnath</li>
            <li>{">"}  Badrinath</li>
            <li>{">"}  Ramayana Yatra</li>
            <li>{">"}  9 Devi yatra</li>
            <li>{">"}  Char Dham Yatra</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Powered By | Namrata Universal | All Rights are Reserved by
          Jingleholidaybazar
        </p>
      </div>
    </footer>
  );
};
