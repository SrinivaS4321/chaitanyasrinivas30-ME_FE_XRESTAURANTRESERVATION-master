import React from "react";

function FooterLink({ href = "#", children }) {
  return (
    <a className="footer-link" href={href}>
      {children}
    </a>
  );
}

export default FooterLink;