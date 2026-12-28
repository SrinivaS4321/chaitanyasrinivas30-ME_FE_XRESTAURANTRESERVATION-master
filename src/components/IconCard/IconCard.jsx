import React from "react";

function IconCard({ icon, title, description }) {
  return (
    <div className="icon-card">
      <div className="icon-card-image">
        {icon}
      </div>

      <div className="icon-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default IconCard;