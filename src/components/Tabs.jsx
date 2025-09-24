import React, { useState } from "react";
import ".././App.css";
import { PlacesGrid } from "./TabsContent";

export const Tabs = () => {
  const [activeTab, setActiveTab] = useState("North India");

  const tabData = {
    "North India": (
        <PlacesGrid />
    ),
    "East India": (
      <p>
        Discover Sikkim, Darjeeling tea gardens, Odisha temples, and the cultural richness of Kolkata.
      </p>
    ),
    "West India": (
      <p>
        Visit the deserts of Rajasthan, beaches of Goa, and heritage cities like Ahmedabad & Mumbai.
      </p>
    ),
    "South India": (
      <p>
        Experience Kerala backwaters, Tamil Nadu temples, Karnataka’s Mysore, and Hyderabad’s food.
      </p>
    ),
  };

  return (
    <div>
      <div className="tabs">
        {Object.keys(tabData).map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tabData[activeTab]}
      </div>
    </div>
  );
};