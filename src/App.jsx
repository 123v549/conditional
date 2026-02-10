import { useState } from 'react'
import './App.css'

function App(){
  // const [isLogin,setisLogin]=useState(false);
  // const logInOrOut=()=>{
  //   setisLogin(!isLogin)
  const[txt,setTxt]=useState("");
  const changeText=(event)=>{
    setTxt(event.target.value)
  }

  return (
    <>
    {/* <div>
      <h1>{isLogin ? "welcome,user":"please Login"}</h1>
      <div>gti
        <button onClick={logInOrOut} >{isLogin ? "Log out":"Log in"}</button>
      </div>
    </div> */}
    <input className='input' type="text" value={txt} onChange={changeText} placeholder="Type something" />
    <p>{txt}</p>
    </>
  )
}
export default App
