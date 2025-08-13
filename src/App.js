import React, {useState} from "react";

function Sayac() {

    
const [count,setCount] = useState(0);
const increase = () => {
  console.log("Arttırma işlemi yapıldı");
  setCount (count + 1)
};
const decrease = () => {
  console.log("Azaltma işlemi yapıldı");

  if (count>0){setCount(count -1 )};
  }
  const reset = () => {
    console.log("Sıfırlama işlemi yapıldı");
    setCount(0);
  };

  return (
    
<div style={{ textAlign: "center", marginTop: "50px" }} >
  
  <h1 style={{fontSize : "70px",}} >Sayac </h1> 

  
  <p style={{fontSize: "100px" , }}>{count}</p>

  <button  style={{height: "50px", width: "100px", color:"red" }} onClick={decrease}>Azalt</button> 
  <button style={{height: "50px", width: "100px",color:"blue"}} onClick={increase} >Arttır</button>
    <button style={{height: "50px", width: "100px", color:"green"}} onClick={reset}>Sıfırla</button> 
    

</div>

  );
}

export default Sayac;
