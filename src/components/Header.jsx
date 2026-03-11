import { Link, useLocation } from "react-router-dom";
import "../styles/style.css";

function Header() {
  const location = useLocation();

  return (
    <header className="header">
      <div className="logo">GL</div>
      <nav>
        {["/", "/about", "/projects", "/blog", "/contact"].map((path, index) => {
          const names = ["Home", "About", "Projects", "Blog", "Contact"];
          return (
            <Link
              key={path}
              to={path}
              className={location.pathname === path ? "active" : ""}
            >
              {names[index]}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export default Header;