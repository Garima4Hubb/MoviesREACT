import { useState } from "react";

function Hooks(){

    const[count,setCount]=useState(0);
    const[count1, setCount1]=useState(0);
    const[show, setShow]=useState(false);
    const[password, setPassword]=useState(" ")
    const[text, setText]=useState("")
    const[colour,setColour]=useState("white")
    const[dark, setDark]=useState(false)
    const[name, setName]=useState("")


    return(
        <>
          <h1>Click on buttons</h1>
          <button onClick={()=>setCount(count+1)}>Increase by {count}</button>
          <button onClick={()=>setCount(0)}>Reset for Increase</button>
          <button onClick={()=>setCount1(count1-1)}>Decrease by {count1}</button><br></br>
          <button onClick={()=>setCount1(0)}>Reset for Decrease</button>
    <div>
      <input
        type={show ? "text" : "password"}
        value={password}
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>

    <div>
        <input type="text" placeholder="Type the name" onChange={(e)=>setText(e.target.value)}></input>
        <h1>{text.length}</h1>
    </div>

    <div style={{ backgroundColor: colour }}>
       

        <button onClick={()=>setColour("Red")}>Red</button>
        <button  onClick={()=>setColour("Blue")}>Blue</button>
        <button  onClick={()=>setColour("Green")}>Green</button>

    </div>
    <div style={{backgroundColor:dark?"black":"white"}}>
        <button onClick={()=>setDark(!dark)}>{dark?"Set White":"Set dark"}</button>
    </div>

    <div>
        <input type="text" placeholder="type here....." onChange={(e)=>setName(e.target.value)}></input>
        <h1>Hello {name}</h1>

    </div>
    <h1> hello ❤</h1>
      </>
    );
}
export default Hooks;