import {useState} from 'react';
let name = "Molhham";
export default function MyButton(){
    const state = useState("Ahmad");
    // const [name,setName] = useState("Ahmad");
    const value = state[0];
    const setvalue = state[1];
    function handleClick(){
        if(value === "Molham"){
            setvalue("Ali");
        }else{
           setvalue("Molham");

        }
    }

    return (
        <div>
            <button onClick={handleClick}>Click me</button>
            <h1>{value}</h1>
        </div>
    )
}
 