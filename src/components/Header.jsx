export default function Header() {
  return (
    <header className="container site-header">
      <a className="wordmark" href="#">
        bhavya<span>.</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Let's talk ↗</a>
      </nav>
    </header>
  );
}
