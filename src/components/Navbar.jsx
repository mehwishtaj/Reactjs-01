// function Navbar() {
//   return (

//     <header className="navbar">
//       <div className="logo">SoftLand</div>

//       <ul className="nav-links">
//         <li>Home</li>
//         <li>About</li>
//         <li>Features</li>
//         <li>Pricing</li>
//         <li>Contact</li>
//       </ul>

      
//     </header>

//   );
// }

// export default Navbar;


import { useState } from "react";

function Navbar() {
  const [active, setActive] = useState("Home");

  const links = ["Home", "About", "Features",  "Contact","Footer"];

  return (
    <header className="navbar">
      <div className="logo">SoftLand</div>

      <ul className="nav-links">
        {links.map((item) => (
          <li
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item}
          </li>
        ))}
      </ul>

     
    </header>
  );
}

export default Navbar;
