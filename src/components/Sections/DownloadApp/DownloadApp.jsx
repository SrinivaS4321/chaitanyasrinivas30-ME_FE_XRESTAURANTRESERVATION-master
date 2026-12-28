import React from "react";

function DownloadApp() {
  return (
    <section className="download-app">
      <div className="download-app-content">
        <h2>Enjoy Great Food Experiences</h2>

        <p>
          Discover amazing restaurants, explore delicious cuisines,
          and reserve your table with ease.
        </p>

        <div className="download-app-buttons">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Play
          </a>

          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
          >
            App Store
          </a>
        </div>
      </div>

      <div className="download-app-image">
        <img
          src="/assets/download-app.png"
          alt="Restaurant booking application"
        />
      </div>
    </section>
  );
}

export default DownloadApp;