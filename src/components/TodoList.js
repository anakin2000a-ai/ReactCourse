import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import Todo from './Todo';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';

import { v4 as uuidv4 } from 'uuid';
import { useState, useContext,useEffect,useMemo } from 'react';
import { TodosContext } from '../contexts/todosContext';

export default function TodoList() {
  const [titleInput, setTitleInput] = useState('');
 
  const { todos, setTodos } = useContext(TodosContext);

   
  const [displayTodosType, setDisplayTodosType] = useState("all");
  //filter 
  const completedTodos =useMemo(()=>{
 
    return  todos.filter((t) => {
          return t.isCompleted;
        });
  },[todos]);
 

  const notcompletedTodos =  useMemo(()=>{
      todos.filter((t) => {
      console.log("helo2");
      return !t.isCompleted;
      });
    },[todos]);

  let  todosToBeRendered = todos;  
  if (displayTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayTodosType === "non-completed") {
    todosToBeRendered = notcompletedTodos;
  }else{
    todosToBeRendered = todos;
  }
 

  const todosJsk = todosToBeRendered.map((t) => {
  return <Todo key={t.id} todo={t} />;
});

  useEffect(() => {
    const storageTodos =JSON.parse( localStorage.getItem('todos'))??[];
    setTodos(storageTodos);

  },[]);
  function handleAddClick() {
    if (titleInput.trim() === '') {
      return;
    }


   


    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: 'تفصيل جديد',
      isCompleted: false,
    };

    setTodos([...todos, newTodo]);
    localStorage.setItem('todos', JSON.stringify([...todos, newTodo]));
    setTitleInput('');
  }
  function changeDisplayTodosType(event) {
    setDisplayTodosType(event.target.value);
  }
  return (
    <>
    
    
      <CssBaseline />

      <Container maxWidth="sm">
        <Card sx={{ minWidth: 275 }} style={{

          maxHeight: '80vh',
          marginTop: '50px',
          overflowY: 'scroll',
        }}>
          <CardContent>
            <Typography variant="h5">my tasks</Typography>

            <Divider light />

            <ToggleButtonGroup
              style={{ marginTop: '30px' }}
              value={displayTodosType}
              exclusive
              onChange={changeDisplayTodosType}
              aria-label="text alignment"
              color="primary" 
            >
              <ToggleButton value="all" aria-label="all">
                الكل
              </ToggleButton>
 
              <ToggleButton value="completed" aria-label="completed">
                المنجز
              </ToggleButton>

              <ToggleButton value="non-completed" aria-label="non-completed">
                غير المنجز
              </ToggleButton>
            </ToggleButtonGroup>

            {todosJsk}

            <Grid sx={{ paddingTop: '10px' }} container spacing={1}>
              <Grid size={8}>
                <TextField
                  style={{ width: '100%', height: '100%' }}
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                />
              </Grid>

              <Grid size={4}>
                <Button
                  style={{ width: '100%', height: '100%' }}
                  variant="contained"
                  onClick={handleAddClick}
                  deisabled={titleInput.length === 0}
                >
                  اضافة
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}