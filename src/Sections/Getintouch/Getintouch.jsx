import { useState } from "react";
import "./Getintouch.css";

// Google Maps links for Darshan Productions, Dhankawadi, Pune
const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.4446487961204!2d73.8519488!3d18.4635677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eab098b671a5%3A0xe54d6fa0a0684074!2sDarshan%20Productions!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir//Darshan+Productions,+S.No+28%2F39,+behind+Bharati+Hospital,+Raghav+Nagar,+Chaitanya+Nagar,+Dhankawadi,+Pune,+Maharashtra+411043/";

export default function GetInTouch() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  console.log("Contact form submitted:", form);

  setForm({
    name: "",
    email: "",
    phone: "",
  });
};

  return (
    <section className="contact-section">
      <div className="contact-left">
        <h1>
          GET IN <span className="accent">TOUCH</span>
        </h1>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />
          <button type="submit">Send</button>
        </form>

        <p className="privacy-note">
          We respect your privacy — we never share your data.
        </p>
      </div>

      <aside className="contact-right" aria-label="Location map">
        <a
          className="directions-link"
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
        >
          Directions →
        </a>
        <div className="map-frame">
          <iframe
            className="map-embed"
            title="Darshan Productions location"
            src={MAP_EMBED_SRC}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </aside>
    </section>
  );
}