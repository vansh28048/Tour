import React from "react";
import ".//../App.css";

export const ImageCollage = ({src, alt, span, span2, alt2, src2, src3, alt3, span3}) => {
  return (
    <div className="image-grid"> 
      <div className="image-card big">
        <img
          src={src}
          alt={alt}
        />
        <span className="label">{span}</span>
      </div>

      <div className="image-card small">
        <img
          src={src2}
          alt={alt2}
        />
        <span className="label">{span2}</span>
      </div>

      <div className="image-card small">
        <img
          src={src3}
          alt={alt3}
        />
        <span className="label">{span3}</span>
      </div>
    </div>
  );
};
