import Menu from "./Menu";

function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <a href="#home" className="logo">
          A to Z Store
        </a>

        <Menu />
      </div>
    </header>
  );
}

export default Header;