import vortex from "../assets/projectimg/image2.png";

export default function Hero() {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div>
        <p className="eyebrow">Bhavya Minocha / Web developer</p>
        <h1 id="hero-title">
          Curious by nature.
          <br />
          Building for
          <br />
          the <span>web.</span>
        </h1>
        <p className="hero-description">
          I'm a Computer Science student turning ideas into websites. Exploring
          full-stack development, one project at a time.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#work">
            Explore my work ↓
          </a>
          <a className="text-link" href="#contact">
            Get in touch ↗
          </a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/bhavyacoder2008">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/bhavya-minocha-b09630369">
            LinkedIn ↗
          </a>
        </div>
      </div>
      <a className="hero-feature" href="#vortex" aria-label="Explore Vortex">
        <div className="feature-top">
          <span>From idea to interface</span>
          <span>↗</span>
        </div>
        <div className="hero-screen">
          <img
            src={vortex}
            alt="Vortex profile page with account statistics and posts"
            width="1910"
            height="965"
            fetchPriority="high"
          />
        </div>
        <div className="feature-bottom">
          <div>
            <strong>Vortex</strong>
            <span>A little more connected.</span>
          </div>
          <span>React + Node.js</span>
        </div>
      </a>
      <div className="hero-bottom">
        <span>Thoughtful interfaces. Practical ideas.</span>
        <a href="#work">Scroll to explore ↓</a>
      </div>
    </section>
  );
}
