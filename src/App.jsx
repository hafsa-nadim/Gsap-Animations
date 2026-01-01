import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './App.css';
import React from 'react';


function App() {

useGSAP(()=>{
  gsap.to('.box1' , {
  x: 900 ,
  delay:2,
  duration:6,
  rotate:720,
  repeat:-1
  })
    gsap.from('.box2' , {
  y: 900 ,
  delay:2,
  duration:6,
  rotate:720,
  repeat:-1
  })
})

  return (
    <>    
    <div className='box1'></div>
    <br />
    <div className="box2"></div>
    </>

  )
}

export default App
