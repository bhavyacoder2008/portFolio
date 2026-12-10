import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("bhavyaminocha123@gmail.com");
      setStatus("Email copied to clipboard.");
    } catch {
      setStatus("Couldn't copy. Select the email address above.");
    }
  }
  return (
    <section className="container section contact-section" id="contact">
      <p className="eyebrow">Good things start with a conversation</p>
      <h2>
        Have something
        <br />
        in <span>mind?</span>
      </h2>
      <p>A project, an idea, or just a hello. I'd love to hear from you.</p>
      <a className="email-link" href="mailto:bhavyaminocha123@gmail.com">
        bhavyaminocha123@gmail.com ↗
      </a>
      <button className="button outline" onClick={copyEmail}>
        Copy email
      </button>
      <span className="copy-status" role="status">
        {status}
      </span>
    </section>
  );
}
