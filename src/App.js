import logo from './logo.svg';
import './App.css';
import Myfunction from './Myfunction';
import Header from './Header';
import Post from './Post';
import SideMenu from './SideMenu';
const showCategories= true;

function App() {
  return (
    <div className="App">
      <Header />
      <div style={{display:"flex", justifyContent:"center"}}>
          {/*Post and side menu Container*/}
          <div style={{display:"flex",width:"60%"}} >
            {/*Post menu*/}
            <div style={{width:"70%" }}>
              <Post postName="firstPost" bodyPost="This is the content of the first post." />
              <Post postName="secondPost" bodyPost="This is the content of the second post." />
              <Post postName="thirdPost" bodyPost="This is the content of the third post." />
              <Post postName="fourthPost" bodyPost="This is the content of the fourth post." />
              <Post postName="fifthPost" bodyPost="This is the content of the fifth post." />
              <Post  />
              <Post  />
            </div>
            {/*Side menu*/}
            <div style={{width:"30%" }}>
              <AppSideMenu />
            </div>

          </div>
      </div>
      
      
    
    </div>
  );
}

function AppSideMenu(){
  if(showCategories==true){
    return(
        <SideMenu />
    )

  }else{
    return(<div></div>)
  }

}

export default App;
