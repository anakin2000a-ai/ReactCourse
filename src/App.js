import logo from './logo.svg';
import './App.css';
 import { useState } from 'react';
 
function App() {
  function handleCount(){ 
    // setCount(count + 1);
    // setCount(count + 1);
      setCount((prevCount) => prevCount + 1);
      setCount((prevCount) => prevCount + 1);

  }
  const [count, setCount] = useState(0);
   return (
   <div className="App" style={{paddingTop:"300px"}}>
     {count}
    <button onClick={handleCount}>click me </button>
  
    </div>
  );
}


export default App;
