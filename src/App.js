import logo from './logo.svg';
import './App.css';
import Myfunction from './Myfunction';
import Header from './Header';
import Post from './Post';
import SideMenu from './SideMenu';
function App() {
  const posts=[
    {
      id:1,
      postName:"firstPost",
      bodyPost:"This is the content of the first post."
    },
    {
      id:2,
      postName:"secondPost",
      bodyPost:"This is the content of the second post."
    },
    {
      id:3,
      postName:"thirdPost",
      bodyPost:"This is the content of the third post."
    },
    {
      id:4,
      postName:"fourthPost",
      bodyPost:"This is the content of the fourth post."
    }
  ]
  const postList=posts.map((post)=>{
    return <Post key={post.id} postName={post.postName} bodyPost={post.bodyPost}/>
  });
  return (
    <div className="App">
      <Header />
      <div style={{display:"flex", justifyContent:"center"}}>
          {/*Post and side menu Container*/}
          <div style={{display:"flex",width:"60%"}} >
            {/*Post menu*/}
            <div style={{width:"70%" }}>
              {postList}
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
