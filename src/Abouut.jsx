import { useState } from "react";

function Abouut() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="about">
      <div className="about-container">
        

        <div>
          <h1>About Us</h1>
          <h2>Ducimus rerum libero <br />reprehenderit cumque</h2>
          <p>Ipsa sint sit. Quis ducimus tempore dolores impedit et dolor cumque alias maxime. Enim reiciendis minus et rerum hic non. Dicta quas cum quia maiores iure. Quidem nulla qui assumenda incidunt voluptatem tempora deleniti soluta.</p>

          {showMore && (
            <p>
              Built with React, clean UI, reusable components and easy
              customization.
            </p>
          )}

          <button
            className="primary-btn"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Read Less" : "Read More"}
          </button>

          <div className="about-boxes">
            <div className="about-box"> <h2>🏐Eius provident</h2>
            <p>Magni repellendus vel ullam hic officia accusantium ipsa dolor omnis dolor voluptatem</p></div>
            <div className="about-box"> <h2>🀄Rerum aperiam</h2>
            <p>Autem saepe animi et aut aspernatur culpa facere. Rerum saepe rerum voluptates quia</p></div>
            <div className="about-box"> <h2>📰Veniam omnis</h2>
            <p>Omnis perferendis molestias culpa sed. Recusandae quas possimus. Quod consequatur corrupti</p></div>
          </div>
        </div>
        
      </div>
     
    </section>
  );
}

export default Abouut;
