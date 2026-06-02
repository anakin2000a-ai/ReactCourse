import './App.css';
import TodoList from './components/TodoList';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { TodosContext } from './contexts/todosContext';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const theme = createTheme({
  typography: {
    fontFamily: ['A'],
  }, 
  palette: {
    primary: {
      main: '#191b1f',
    },
    secondary: {
      main: '#1a1f19',
    },
  },
});

function App() {
  const initialTodos = [
    {
      id: uuidv4(),
      title: 'عنوان 1',
      details: 'تفصيل 1',
      isCompleted: false,
    },
    {
      id: uuidv4(),
      title: 'عنوان 2',
      details: 'تفصيل 2',
      isCompleted: false,
    },
  ];

  const [todos, setTodos] = useState(initialTodos);

  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: '#191b1f',
          height: '100vh',
          direction: 'rtl',
        }}
      >
        <TodosContext.Provider value={{ todos, setTodos }}>
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;