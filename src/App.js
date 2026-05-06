import logo from './logo.svg';
import './App.css';
 
 
function App() {
  const tasks = [
    {id:1 ,title:"Task 1", description:"Description for Task 1"},
    {id:2 ,title:"Task 2", description:"Description for Task 2"},
    {id:3 ,title:"Task 3", description:"Description for Task 3"},
  ];
  const handleTaskClick = tasks.map((task)=> {
    return (
      <li key={task.id}>{task.title}</li>
    )
    
  });
  return (
    <div className="App">
      <ul>
        {handleTaskClick}
      </ul>
     
      
    
    </div>
  );
} 

export default App;
