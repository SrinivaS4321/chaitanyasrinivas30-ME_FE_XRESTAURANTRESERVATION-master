import React from "react";

function BlogCard({ image, title, description, date, link }) {
  return (
    <article className="blog-card">
      <img
        className="blog-card-image"
        src={image}
        alt={title}
      />

      <div className="blog-card-content">
        {date && <small>{date}</small>}

        <h3>{title}</h3>

        <p>{description}</p>

        {link && (
          <a href={link} className="blog-read-more">
            Read More
          </a>
        )}
      </div>
    </article>
  );
}

export default BlogCard;