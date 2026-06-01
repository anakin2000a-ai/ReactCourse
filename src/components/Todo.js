 import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));




 export default function Todo({todo,handleCheck}){
  function handleCheckClick(todoId){
    handleCheck(todoId);
  }
    return(
        <>
            <Card className="todoCard" sx={{ minWidth: 275 ,background:"#283593",marginTop:5}}>
                    <CardContent>
                         <Grid container spacing={2}>
                            <Grid size={8}  >
                            
                                <Typography variant="h5" sx={{textAlign:"right",color:"white"}}>
                                    {todo.title}
                                </Typography>
                                <Typography variant="h6"sx={{textAlign:"right",color:"white"}}>
                                    {todo.details}
                                </Typography>
                       
                            </Grid>
                            <Grid size={4} sx={{display:"flex", justifyContent:"space-around", alignItems:"center"}}  >
                                <IconButton className="iconButton" aria-label="delete" style={{
                                color:todo.isCompleted ? "white" : "#8bc34a",
                                background:todo.isCompleted ? "#8bc34a" : "white",border:"solid #8bc34a 3px"}}
                                onClick={()=>{
                                        handleCheckClick(todo.id)
                                } } 
                                >
                                     <CheckBoxIcon />
                                </IconButton>
                                <IconButton className="iconButton" aria-label="delete" style={{color:"#1769aa",background:"white",border:"solid #1769aa 3px"}}>
                                     <EditOutlinedIcon />
                                </IconButton>
                                <IconButton className="iconButton" aria-label="delete" style={{color:"#b23c17",background:"white",border:"solid #b23c17 3px"}}>
                                     <DeleteOutlineOutlinedIcon />
                                </IconButton>
                                {/* <CheckBoxIcon /> */}
                             </Grid>
                           
                        </Grid>
                        
                
                    </CardContent>

                </Card>
        </>
    );
 }