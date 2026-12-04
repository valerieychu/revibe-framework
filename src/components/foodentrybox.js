import React, { useState } from "react";
import "../styles/global.less";
import "../styles/foodentrybox.less";

const FoodEntryBox = ({ value, onChange, placeholder, backgroundColor }) => {
  return (
    <div
      className="foodentrybox-container"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};
export default FoodEntryBox;
