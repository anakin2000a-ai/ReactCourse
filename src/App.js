import logo from './logo.svg';
import './App.css';
import Myfunction from './Myfunction';
import Header from './Header';
import Post from './Post';
import SideMenu from './SideMenu';
function App() {
  return (
    <div className="App">
      <Header />
      <div style={{display:"flex", justifyContent:"center"}}>
          {/*Post and side menu Container*/}
          <div style={{display:"flex",width:"60%"}} >
            {/*Post menu*/}
            <div style={{width:"70%" }}>
              <Post />
              <Post />
              <Post />
              <Post />
              <Post />
            </div>
            {/*Side menu*/}
            <div style={{width:"30%" }}>
              <SideMenu />
            </div>
          </div>
      </div>
      
      
    
    </div>
  );
}


export default App;
