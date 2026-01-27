import React from 'react'
import './Input.css'

const Input = ( {data, setData}) => {
  return (
    <div className='form'>
      <h2>Form</h2>

      <h2>Introduction</h2>
      <input 
        placeholder='Your Name'
        onChange={(e) => setData({ ...data, name: e.target.value})}
      />
      <input 
        placeholder='Your Role (Job)'
        onChange={(e) => setData({ ...data, role: e.target.value})}
      />

      <h2>About you</h2>
      <textarea 
        placeholder='Bio here...'
        onChange={(e) => setData({ ...data, bio: e.target.value})}
      />

      <h2>Skills</h2>
      <input 
        placeholder='Your Skills'
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setData({
              ...data,
              skills: [...data.skills, e.target.value]
            });
            e.target.value = ""
          }
        }}
      />

      <h2>Projects</h2>
      <input 
        placeholder='Your Projects'
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setData({
              ...data,
              projects: [...data.projects, e.target.value]
            })
            e.target.value = ""
          }
        }}
      />

      <h2>Experience</h2>
      <input 
        placeholder='Your Experience'
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setData({
              ...data,
              experience: [...data.experience, e.target.value]
            })
            e.target.value = ""
          }
        }}
      />

      <h2>Contact</h2>
      <input 
        placeholder='Your Contact'
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setData({
              ...data,
              contact: [...data.contact, e.target.value]
            })
            e.target.value = ""
          }
        }}
      />

    </div>
  )
}

export default Input