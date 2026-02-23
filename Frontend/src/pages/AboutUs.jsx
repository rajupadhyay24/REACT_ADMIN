import { useState } from "react";
import "./AboutUs.css";

const AboutUs = () => {
  const [formData, setFormData] = useState({
    title: "",
    image: null,
    aboutSky: "",
    enterprise: "",
    footer: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("About Us Saved");
  };

  return (
    <div className="form-wrapper">
      <h2 className="heading">About Us Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input type="text" name="title" onChange={handleChange} required />

        <label>About Us Image</label>
        <input type="file" name="image" onChange={handleChange} required />

        <label>About SkyIIOT</label>
        <textarea name="aboutSky" onChange={handleChange} required />

        <label>Enterprise Para</label>
        <textarea name="enterprise" onChange={handleChange} required />

        <label>Footer</label>
        <textarea name="footer" onChange={handleChange} required />

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AboutUs;
