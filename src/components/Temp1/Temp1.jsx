import React from 'react'
import './Temp1.css'

const Temp1 = ({ data }) => {
  return (
    <div className="tmp_1">
      <header className="card_header">
        <h1>{data.name || "Your Name"}</h1>
        <p className="subtitle">{data.role || "Role / Job"}</p>
      </header>

      <div className="card_content">
        <label>About Me</label>
        <p className="bio_text">{data.bio || "Write a short bio to introduce yourself."}</p>

        <label>Skills</label>
        <div className="skills_container">
          {data.skills.map((skill, i) => (
            <span key={i} className="skill_tag">{skill}</span>
          ))}
        </div>

        <label>Projects</label>
        <ul>
          {data.projects.map((project, i) => (
            <li key={i}>{project}</li>
          ))}
        </ul>

        <label>Experience</label>
        <ul>
          {data.experience.map((exp, i) => (
            <li key={i}>{exp}</li>
          ))}
        </ul>

        <label>Contact</label>
        <div className="contact_container">
          {data.contact.map((contact, i) => (
            <span key={i} className="contact_tag">{contact}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Temp1