import './App.css';
 import {Routes, Route,Link} from "react-router-dom";
 import Hello from "./Hello";
 import Home from "./Home";
 import PostsList from "./PostsList";
function App() {
  const title="hello"
  return (
    <div className="App" style={{ fontSize: "30px" }}>
      {/* <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/hello">Hello</a></li>
      </ul> */}
      <Link to="/">
        <button style={{ fontSize:"30px" }}>Home</button>
      </Link>
      <Link to="/hello">
        <button style={{ fontSize:"30px" }}>Hello</button>
      </Link>
      <Link to="/posts">
        <button style={{ fontSize:"30px" }}>Posts</button>
      </Link>
        {/* Routes */}
        <Routes>
          <Route path="/hello" element={<Hello/>} />
          <Route path="/posts" element={<PostsList/>} />
          <Route path="/" element={<Home/>} />
        </Routes>
    </div>
  

  );
}

export default App;