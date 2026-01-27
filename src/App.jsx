import React, { useState } from 'react'
import './styles/App.css'

import Input from './components/Input/Input.jsx'
import Output from './components/Output/Output.jsx'
import Temp1 from './components/Temp1/Temp1.jsx'

const App = () => {
  const userData = {
    name: "",
    role: "",
    bio: "",
    skills: [],
    projects: [],
    experience: [],
    contact: []
  }

  const [data, setData] = useState(userData)

  return (
    <div className='app'>
      <h1>PORFOLIO</h1>

      <div className='in_out'>
        <Input data={data} setData={setData} />
        <Output data={data} />
        <Temp1 data={data} />

        
      </div>
    </div>
  )
}

export default App