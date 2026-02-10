
import { useState } from 'react';
import styles from './App.module.css';
import Buttons from './Buttons';
import Display from './display';
function App() {
let arr=["C","1","2","+","3","4","-","5","6","*","7","8","/","=","9","0","."];
let [textinput,settextinput]=useState("");

const handleclick=(event)=>{
let val=event.target.id;
if(val==="="){
   const result=eval(textinput);
   settextinput(result);
}
 else if(val==="C")
  settextinput("");
else{
  settextinput(textinput+val);
}
}


  return (
    <center>
    <div className={styles.boundary}>
      <Display text={textinput}></Display>
    <div className={styles.buttons}>
         {arr.map(item=><Buttons value={item} handleclick={handleclick}></Buttons>)}
    </div>
    </div>
</center>
  
  );
}

export default App
