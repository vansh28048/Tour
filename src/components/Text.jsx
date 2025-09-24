import React from "react";
import ".//../App.css"

export const Text = ({ title, description }) => {
  return (
      <div className="text">
        <h2 className="services">{title}</h2>
        <p className="text-des">{description}</p>
      </div>
  );
};
