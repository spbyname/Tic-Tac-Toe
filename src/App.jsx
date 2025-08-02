import { useState, useRef } from 'react'
import './App.css'

let data = ["","","","","","","","",""];


function App() {

  let[count,setCount] = useState(0);
  let[lock,setLock] = useState(0);
  let headRef = useRef(null);

  function toggle(e,num){
    if(lock || e.target.innerText!="") return;
   
    if(count%2==0){
      e.target.innerHTML = "<h2>X</h2>";
      data[num] = "X";
    }
    else{
      e.target.innerHTML = "<h2>O</h2>";
      data[num] = "O";
    }
    setCount(count+1);
    checkWin();
  }

  function checkWin(){
    if(data[0]==data[1] && data[1]==data[2] && data[2]!=""){
      won(data[0]);
    }
    if(data[3]==data[4] && data[4]==data[5] && data[5]!=""){
      won(data[5]);
    }
    if(data[6]==data[7] && data[7]==data[8] && data[8]!=""){
      won(data[8]);
    }
    if(data[0]==data[3] && data[3]==data[6] && data[6]!=""){
      won(data[6]);
    }
    if(data[1]==data[4] && data[4]==data[7] && data[7]!=""){
      won(data[7]);
    }
    if(data[2]==data[5] && data[5]==data[8] && data[8]!=""){
      won(data[8]);
    }
    if(data[0]==data[4] && data[4]==data[8] && data[8]!=""){
      won(data[8]);
    }
    if(data[2]==data[4] && data[4]==data[6] && data[6]!=""){
      won(data[6]);
    }
  }

  function won(winner){
    setLock(1);
      headRef.current.innerHTML = `Congrats ${winner} won`;
  }

  function reset(){
    window.location.reload();
  }

  return (
    <>
    <div className="game">
       <div className='heading' ref={headRef}>Tic-Tac-Toe</div>
       <div className="container">
          <div className="row">
            <div className="box" onClick={(e)=>{toggle(e,0)}}></div>
            <div className="box" onClick={(e)=>{toggle(e,1)}}></div>
            <div className="box" onClick={(e)=>{toggle(e,2)}}></div>
          </div>
          <div className="row">
            <div className="box" onClick={(e)=>{toggle(e,3)}}></div>
            <div className="box" onClick={(e)=>{toggle(e,4)}}></div>
            <div className="box" onClick={(e)=>{toggle(e,5)}}></div>
          </div>
          <div className="row">
            <div className="box" onClick={(e)=>{toggle(e,6)}}></div>
            <div className="box" onClick={(e)=>{toggle(e,7)}}></div>
            <div className="box" onClick={(e)=>{toggle(e,8)}}></div>
          </div>
       </div>
       <button className='reset' onClick={reset}>RESET</button>
    </div>
    </>
  )
}

export default App
