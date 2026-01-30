import React from "react";
import "./Temp3.css";

const Temp3 = ({ data }) => {
  return (
    <div className="tmp_3">
      <header className="header">
        <h1>{data.name || "Your Name"}</h1>
        <p>{data.role || "Job Title"}</p>
      </header>

      <div className="content">
        <aside className="left">
          <section>
            <h4>Contact</h4>
            {data.contact.map((c, i) => (
              <p key={i}>{c}</p>
            ))}
          </section>

          <section>
            <h4>Skills</h4>
            <ul>
              {data.skills.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </section>
        </aside>

        <main className="right">
          <section>
            <h4>Summary</h4>
            <p>{data.bio || "Professional summary goes here."}</p>
          </section>

          <section>
            <h4>Projects</h4>
            <ul>
              {data.projects.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </section>

          <section>
            <h4>Experience</h4>
            <ul>
              {data.experience.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Temp3;
