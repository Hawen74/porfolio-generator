import React from "react";
import "./Temp2.css";

const Temp2 = ({ data }) => {
  return (
    <div className="tmp_2">
      <aside className="sidebar">
        <h2 className="name">{data.name || "Your Name"}</h2>
        <p className="role">{data.role || "Role / Job"}</p>

        <div className="section">
          <h4>Contact</h4>
          {data.contact.map((c, i) => (
            <p key={i} className="contact_item">{c}</p>
          ))}
        </div>

        <div className="section">
          <h4>Skills</h4>
          <div className="skills_list">
            {data.skills.map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>
      </aside>

      <main className="main_content">
        <section>
          <h3>About Me</h3>
          <p>{data.bio || "Write something about yourself here."}</p>
        </section>

        <section>
          <h3>Projects</h3>
          <ul>
            {data.projects.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3>Experience</h3>
          <ul>
            {data.experience.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Temp2;
