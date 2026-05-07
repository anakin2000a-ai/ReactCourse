import { useState } from "react";
  
export default function MyInput(){
    const [MyInputValue,SetMyInputValue] = useState("");
    function handleChange(event){
        SetMyInputValue(event.target.value);
    }
    return (
        <div>
            <label>yourName:{MyInputValue}</label>
              <input type="text" value={MyInputValue} onChange={handleChange} />
        </div>
    )
}