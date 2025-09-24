import React from "react";
import { motion } from "framer-motion";
import "../App.css";

export const TourPackage2 = () => {
  return (
    <div className="image-gridss">

      <div className="leftt-images">
        <motion.div
          className="leftt-image"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <img src="https://jingleholidaybazar.com/images/Taj-Aravali-Resort-Spa.jpg" />
          <div className="right-textt">
            <h3>Taj Aravali Resort & Spa</h3>
            <p>
              Prices for Taj Aravali Resort and Spa one of the best hotels in
              India, starts at ₹ 12999+ per night
            </p>
          </div>
        </motion.div>

        <motion.div
          className="leftt-image"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <img src="https://jingleholidaybazar.com/images/172808300.jpg" />
          <div className="right-textt">
            <h3>Hotel Mountain face by Snow City Hotels</h3>
            <p>
              Set in Manāli Hotel Mountain face by Snow City Hotels offers
              accommodation with a restaurant, free private parking, a shared
              lounge and a garden. ₹ 1,440+ per night
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="rightt-image"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
      >
        <img src="https://jingleholidaybazar.com/images/5.jpg" />
        <h2>Hideout Premiere</h2>
        <p>
          Hideout Resorts is a collection of elegantly designed hotels and
          resorts in Goa that aim to give our guests the opportunity to enjoy
          Goa in all her glory. Whether it’s the beaches ₹ 4499+
        </p>
      </motion.div>

    </div>
  );
};
