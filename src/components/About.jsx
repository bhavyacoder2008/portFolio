export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">The person behind the pixels</p>
          <h2>
            A curious mind.
            <br />A builder at <span>heart.</span>
          </h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            Hey, I'm Bhavya. I like figuring out how things work — and then
            building something of my own.
          </p>
          <p>
            I'm a Computer Science student focused on full-stack development.
            From social apps to business websites, each project is a chance to
            learn something new and turn an idea into something people can use.
          </p>
          <p>
            Right now, I'm exploring how modern web applications are built and
            scaled, and getting a little better with every iteration.
          </p>
          <div className="skills">
            <div>
              <h3>Frontend</h3>
              <p>React · JavaScript · HTML · CSS</p>
            </div>
            <div>
              <h3>Backend & data</h3>
              <p>Node.js · Express · MongoDB</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
