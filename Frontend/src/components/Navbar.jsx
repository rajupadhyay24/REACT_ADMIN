import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="left">
        ☰ <span>Home</span>
      </div>

      <div className="right">
        <span>🔍</span>
        <span>🔔</span>
      </div>
    </header>
  );
};

export default Navbar;
