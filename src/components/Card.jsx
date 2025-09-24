import React, { useState } from "react";
import { motion } from "framer-motion";
import "../App.css";

export const Card = ({ title, description, info, buttonText, icon }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 50 }}          
      whileInView={{ opacity: 1, y: 0 }}      
      viewport={{ once: false, amount: 0.3 }} 
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0,0,0,0.2)" }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="card-body">
        <motion.div
          className="card-icon"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
        >
          {icon}
        </motion.div>

        <h2 className="card-title">{title}</h2>
        <h3 className="card-info">{info}</h3>

        <motion.p
          className={`card-desc ${isExpanded ? "expanded" : "collapsed"}`}
          layout
        >
          {description}
        </motion.p>

        <motion.button
          onClick={toggleReadMore}
          className="card-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isExpanded ? "Read Less" : "Read More"}
        </motion.button>
      </div>
    </motion.div>
  );
};