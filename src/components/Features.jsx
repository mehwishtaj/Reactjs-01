import { useState } from "react";

function Features() {
  const data = [
    { id: 1, title: "Corporis temporibus maiores provident", },
    { id: 2, title: "Quas et necessitatibus eaque impedit ",  },
    { id: 3, title: "Sunt consequatur ad ut est nulla consectetur", },
   
    
  ];

  const [active, setActive] = useState(null);

  return (
    <>
    <section className="features">
      <h2>Features</h2>
      <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
      <img src="https://bootstrapmade.com/content/demo/SoftLand/assets/img/features-1.svg" alt="" />

      <div className="feature-cards">
        {data.map((item) => (
          <div
            key={item.id}
            className={`feature-card ${
              active === item.id ? "active" : ""
            }`}
            onClick={() => setActive(item.id)}
          >
            <h3>{item.title}</h3>
            {active === item.id && <p>{item.desc}</p>}
          </div>
        ))}
      </div>
    </section>
    </>
  );
}

export default Features;
