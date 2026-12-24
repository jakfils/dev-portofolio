import HamburgerMenu from "./HamburgerMenu";
const Header = () => {
  return (
    <header className="px sticky top-0 z-10 flex items-center justify-between px-4 pt-8 backdrop-blur-3xl md:justify-around">
      <a href="#top">j@kfils</a>
      <nav className="hidden gap-4 md:flex">
        <a href="#about" className="button-primary-1">
          About me
        </a>
        <a href="#contact" className="button-primary-2">
          Contact
        </a>
      </nav>
      <nav className="md:hidden">
        <HamburgerMenu />
      </nav>
    </header>
  );
};
export default Header;
