import './App.css';
 import {Routes, Route,Link} from "react-router-dom";
 import Hello from "./Hello";
 import Home from "./Home";
 import PostsList from "./PostsList";
import PostDetails from './PostDetails';
import {postsContext} from "./contexts/postsContext";
import NotFound from './NotFound';
import NewPost from './NewPost';
import DeletePost from './DeletePost';
import PostLayout from './PostLayout';
function App() {
  let postsData = [
    {id:1, title:"post 1", body:"this is post 1"},
    {id:2, title:"post 2", body:"this is post 2"},
    
    {id:3, title:"post 3", body:"this is post 3"},
    ];
  return (
    <postsContext.Provider value={postsData}>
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
            <Route path="/" element={<Home/>} />

            <Route path="/hello" element={<Hello/>} />
            <Route path="posts/" element={<PostLayout/>}>
              <Route index   element={<PostsList/>} />

              <Route path=":postId" element={<PostDetails/>} />
              <Route path="new" element={<NewPost/>} />
              <Route path="delete" element={<DeletePost/>} />

            </Route>
           
            <Route path ="*" element={<NotFound/>} />
          </Routes>
      </div>
    </postsContext.Provider>
   
  

  );
}

export default App;