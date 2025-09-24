import React from "react";
import { motion } from "framer-motion";
import "../App.css";

export const TourPackage = () => {
  return (
    <div className="image-grids">
      <motion.div
        className="left-image"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src="https://jingleholidaybazar.com/images/Leh03.jpg"
          alt="Amritsar, Punjab"
        />
        <h2>Week At Thiksey Monastery</h2>
        <p>
          This 12-storey complex hosts over 500 monks and is considered to be
          one of the most beautiful Buddhist monasteries in all of Ladakh. For
          Ladakh sightseeing, Thiksey Gompa will enlighten you with knowledge
          about some of the Buddhist culture, lifestyle, scriptures, statues and
          even paintings.
        </p>
      </motion.div>

      <div className="right-images">
        <motion.div
          className="right-image"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <img src="https://jingleholidaybazar.com/images/Solang-Valley.jpg" />
          <div className="right-text">
            <h3>Week At Solang Valley, Manali</h3>
            <p>
              A mini valley located at about 8400 feet above sea level, Solang
              Nala is a short drive away from Manali. If you are looking for
              snow-based activities and sports, winters are the best time to
              visit
            </p>
          </div>
        </motion.div>

        <motion.div
          className="right-image"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
        >
          <img
            src="https://jingleholidaybazar.com/images/india-goa-best-beaches-vagator-beach.jpg"
            alt="Agra, Uttar Pradesh"
          />
          <div className="right-text">
            <h3>Week At Beach in Goa</h3>
            <p>
              Goa is the smallest state in India, Goa is synonymous to many
              captivating things that are best showcase of a life without stress
              and worries. The multitude of beaches in Goa
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};