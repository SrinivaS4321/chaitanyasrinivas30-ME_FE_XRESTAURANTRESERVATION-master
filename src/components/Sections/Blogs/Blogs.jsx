import React from "react";
import BlogCard from "./BlogCard";

function Blogs() {
  const blogData = [
    {
      id: 1,
      image: "/assets/blog1.jpg",
      date: "Food & Dining",
      title: "Discover New Restaurants",
      description:
        "Explore different restaurants and discover new dining experiences.",
    },
    {
      id: 2,
      image: "/assets/blog2.jpg",
      date: "Food Guide",
      title: "Explore Different Cuisines",
      description:
        "Discover delicious cuisines and find your favourite dishes.",
    },
    {
      id: 3,
      image: "/assets/blog3.jpg",
      date: "Dining Tips",
      title: "Plan Your Perfect Dining Experience",
      description:
        "Learn how to choose the right restaurant for every occasion.",
    },
  ];

  return (
    <section className="blogs-section">
      <div className="blogs-heading">
        <h2>Our Latest Blogs</h2>
        <p>Explore food, restaurants and dining experiences.</p>
      </div>

      <div className="blogs-container">
        {blogData.map((blog) => (
          <BlogCard
            key={blog.id}
            image={blog.image}
            date={blog.date}
            title={blog.title}
            description={blog.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Blogs;