import { useState } from 'react'
import "./App.css";
import cute from "/cute2.gif";
import congrats from "/congrats.gif"
import Hurray from "./Hurray"


function App() {
  
  const [style ,setStyle]=useState({})
  const [yes ,setYes]=useState(false)

  const NoEvent=()=>{
    const left = Math.random()*300
    const top =100+ Math.random()*600

    setStyle(
      {
    position:"absolute",
    left:`${left}px`,
    top:`${top}px`
      }
    )
    
  }




  return (
    <>
      <div className="canvas">
        

       { !yes &&<> 
       <img className="image" src={cute} />
        <h2> Will you Marry me ? </h2>
       <button className="button button1" onClick={()=>setYes(true)}> Yes 🥰</button>
        <button className="button button2" onMouseOver={NoEvent}  onClick={NoEvent} style={style} >
             No 🥺 </button>
       </>
       }

       {yes && <>
       <img className="image" src={congrats} />
        <h2> 💕💕I knew you would say Yes!💕💕  </h2>
        <Hurray/>
        <button className="button button1" onClick={()=>{setYes(false); setStyle({});}}> tryAgain🥰</button>
        </>  
      }
       


          
          
      </div>
      
    </>
  );
}

export default App;
