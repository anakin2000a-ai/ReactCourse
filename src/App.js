import logo from './logo.svg';
import Article from './Article.js';
import './App.css';
 
function App() {
  const FirstContent="First Article";
  const SecondContent="Second Article";

  return (
    <div className="App">
      <Article content={FirstContent} name="Molham" email="molham@gmail.com" >
        <h1>Article 1</h1>
      </Article>
      <Article content={SecondContent} name="Ahmed" email="ahmed@gmail.com">
        <h1 style={{backgroundColor:"teal"}}>Article 2</h1>
      </Article>
        
       
    
    </div>
  );
}


export default App;
