import React from "react";
import "./ProfileCard.css";

const ProfileCard = ({ name = "Unknown", age = "N/A", city = "Not Provided" }) => {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>{name}</h2>
        <p>Age: {age}</p>
        <p>City: {city}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
