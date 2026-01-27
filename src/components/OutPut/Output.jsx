import React from 'react'
import './Output.css'

const Output = ({ data }) => {
  return (
    <div className='preview'>
      <h2>Preview</h2>

      <h2>Introduction</h2>
      <p>Your Name: {data.name}</p>
      <p>Your Role: {data.role}</p>

      <h2>About you</h2>
      <p>Your Bio: {data.bio}</p>

      <h2>Skills</h2>
      <p>Your Skills:</p>
      <ul>
        {data.skills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>

      <h2>Projects</h2>
      <p>Your Projects:</p>
      <ul>
        {data.projects.map((project, i) => (
          <li key={i}>{project}</li>
        ))}
      </ul>

      <h2>Experience</h2>
      <p>Your Experience:</p>
      <ul>
        {data.experience.map((exp, i) => (
          <li key={i}>{exp}</li>
        ))}
      </ul>

      <h2>Contact</h2>
      <p>Your Contact:</p>
      <ul>
        {data.contact.map((contact, i) => (
          <li key={i}>{contact}</li>
        ))}
      </ul>
    </div>
  )
}

export default Output