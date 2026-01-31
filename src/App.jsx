import { useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

import './styles/App.css'
import { CiCirclePlus } from "react-icons/ci";
import { FaRegTimesCircle } from "react-icons/fa";

import Input from './components/Input/Input.jsx'
import Output from './components/Output/Output.jsx'
import Temp1 from './components/Temp1/Temp1.jsx'
import Temp2 from './components/Temp2/Temp2.jsx'
import Temp3 from './components/Temp3/Temp3.jsx'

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
  const [showBoard, setShowBoard] = useState(false);
  const [activeTemp, setActiveTemp] = useState(3);
  const templateRef = useRef(null)

  const downloadPDF = async () => {
    const element = templateRef.current
    const canvas = await html2canvas(element, { scale: 2 })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')

    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save(`portfolio-template-${activeTemp}.pdf`)
  }

  return (
    <div className='app'>
      <div className='title'>
        <h1>PORFOLIO</h1>

        <div className='option'>
          {!showBoard && (
            <>
              <p className="text">Choose Template</p>
              <CiCirclePlus className="icon" onClick={() => setShowBoard(true)} />
            </>
          )}

          {showBoard && (
            <>
              <div className='board'>
                <button onClick={() => setActiveTemp(1)}>Template 1</button>
                <button onClick={() => setActiveTemp(2)}>Template 2</button>
                <button onClick={() => setActiveTemp(3)}>Template 3</button>
              </div>

              <FaRegTimesCircle
                className='icon'
                onClick={() => setShowBoard(false)}
              />

              <button className='dowload' onClick={downloadPDF}>
            Download Template
          </button>
            </>
          )}

          
        </div>
      </div>

      <div className='in_out'>
        <Input data={data} setData={setData} />
        <Output data={data} />

        <div ref={templateRef} className="template-container">
          {activeTemp === 1 && <Temp1 data={data} />}
          {activeTemp === 2 && <Temp2 data={data} />}
          {activeTemp === 3 && <Temp3 data={data} />}
        </div>
      </div>
    </div>
  )
}

export default App