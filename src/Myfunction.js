import "./myCssFile.css";
export default function Myfunction(){
    let x=10;
    const objJson={
        name:"Molham",
        age:24,
        city:"Sw"
    }
    const emstyle={
        backgroundColor:"blue",
        color:"white",
        padding:"10px",
        borderRadius:"5px"
    }
      return(
    <div>
        {/* <h1>{sayHello()} {x} HelloWorlld</h1>
      <h1>{x+9}HelloWorlld</h1>
        <h1>{objJson.name} HelloWorlld</h1> */}
        {/* <h1 style={emstyle}> HelloWorlld</h1>
        <h1 style={{backgroundColor:"red"}}> HelloWorlld</h1>
        <h4 className={"comp"}>H4 here</h4> 
         <h4 className="comp">H4 here</h4>*/}
          <h4 className={objJson.name ==="Molham"? "bluec":"redc"}>H4 here</h4>
        <button onClick={sayHello}>Click me</button>
    </div>
  );
}

// function sayHello(){ 
//     return "Hello"; 
// }
function sayHello(){ 
    alert("Hello"); 
}