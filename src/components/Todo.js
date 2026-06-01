import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useContext, useState } from 'react';

import { TodosContext } from '../contexts/todosContext';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export default function Todo({ todo }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const { todos, setTodos } = useContext(TodosContext);

  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        return { ...t, isCompleted: !t.isCompleted };
      }

      return t;
    });

    setTodos(updatedTodos);
  }

  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }

  function handleClose() {
    setShowDeleteDialog(false);
  }

  function handleDeleteConfirm() {
    const updatedTodos = todos.filter((t) => {
      return t.id !== todo.id;
    });

    setTodos(updatedTodos);
    setShowDeleteDialog(false);
  }

  return (
    <>
      <Dialog
        style={{ direction: 'rtl' }}
        onClose={handleClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل أنت متأكد من حذف هذه المهمة؟
        </DialogTitle>

        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن هذا الإجراء.
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} autoFocus>
            إغلاق
          </Button>

          <Button onClick={handleDeleteConfirm} color="error">
            تأكيد الحذف
          </Button>
        </DialogActions>
      </Dialog>

      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          background: '#283593',
          marginTop: 5,
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                variant="h5"
                sx={{
                  textAlign: 'right',
                  color: 'white',
                  textDecoration: todo.isCompleted ? 'line-through' : 'none',
                }}
              >
                {todo.title}
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  textAlign: 'right',
                  color: 'white',
                }}
              >
                {todo.details}
              </Typography>
            </Grid>

            <Grid
              size={4}
              sx={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
              }}
            >
              <IconButton
                className="iconButton"
                aria-label="check"
                style={{
                  color: todo.isCompleted ? 'white' : '#8bc34a',
                  background: todo.isCompleted ? '#8bc34a' : 'white',
                  border: 'solid #8bc34a 3px',
                }}
                onClick={handleCheckClick}
              >
                <CheckBoxIcon />
              </IconButton>

              <IconButton
                className="iconButton"
                aria-label="edit"
                style={{
                  color: '#1769aa',
                  background: 'white',
                  border: 'solid #1769aa 3px',
                }}
              >
                <EditOutlinedIcon />
              </IconButton>

              <IconButton
                className="iconButton"
                aria-label="delete"
                style={{
                  color: '#b23c17',
                  background: 'white',
                  border: 'solid #b23c17 3px',
                }}
                onClick={handleDeleteClick}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
// import * as React from 'react';
// import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';
// import Typography from '@mui/material/Typography';
// import CheckBoxIcon from '@mui/icons-material/CheckBox';
// import Grid from '@mui/material/Grid';
// import IconButton from '@mui/material/IconButton';
// import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
// import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
// import { useContext,useState } from 'react';

// import { TodosContext } from '../contexts/todosContext';
//  import Button from '@mui/material/Button';
// import Dialog from '@mui/material/Dialog';
// import DialogActions from '@mui/material/DialogActions';
// import DialogContent from '@mui/material/DialogContent';
// import DialogContentText from '@mui/material/DialogContentText';
// import DialogTitle from '@mui/material/DialogTitle';
//   const open =true;

// export default function Todo({ todo }) {
//     const [showDeleteDialog, setShowDeleteDialog] = useState(false);
//   const { todos, setTodos } = useContext(TodosContext);

//   function handleCheckClick() {
//     const updatedTodos = todos.map((t) => {
//       if (t.id === todo.id) {
//         return { ...t, isCompleted: !t.isCompleted };
//       }

//       return t;
//     });

//     setTodos(updatedTodos);
//   }
// function handleDeleteClick() {
//   setShowDeleteDialog(true);  
// }
// function handleClose(){
//     setShowDeleteDialog(false);
// }

// // const [open, setOpen] = React.useState(false);

// //   const handleClickOpen = () => {
// //     setOpen(true);
// //   };

// //   const handleClose = () => {
// //     setOpen(false);
// //   };
//   return (
//     <>
//     <Dialog
//         style={{ direction: 'rtl' }}
//         onClose={() => handleClose}
//         open={showDeleteDialog}
//          aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//         role="alertdialog"
//       >
//         <DialogTitle id="alert-dialog-title">
//          هل أنت متأكد من حذف هذه المهمة؟
//         </DialogTitle>
//         <DialogContent>
//           <DialogContentText id="alert-dialog-description">
//         لا يمكنك التراجع عن هذا الإجراء.
//          </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose} autoFocus>
//             اغلاق
//           </Button>
//           <Button>تأكيد الحذف</Button>
//         </DialogActions>
//       </Dialog>

     
//       <Card
//         className="todoCard"
//         sx={{
//           minWidth: 275,
//           background: '#283593',
//           marginTop: 5,
//         }}
//       >
//         <CardContent>
//           <Grid container spacing={2}>
//             <Grid size={8}>
//               <Typography
//                 variant="h5"
//                 sx={{ textAlign: 'right', color: 'white' }}
//               >
//                 {todo.title}
//               </Typography>

//               <Typography
//                 variant="h6"
//                 sx={{ textAlign: 'right', color: 'white' }}
//               >
//                 {todo.details}
//               </Typography>
//             </Grid>

//             <Grid
//               size={4}
//               sx={{
//                 display: 'flex',
//                 justifyContent: 'space-around',
//                 alignItems: 'center',
//               }}
//             >
//               <IconButton
//                 className="iconButton"
//                 aria-label="check"
//                 style={{
//                   color: todo.isCompleted ? 'white' : '#8bc34a',
//                   background: todo.isCompleted ? '#8bc34a' : 'white',
//                   border: 'solid #8bc34a 3px',
//                 }}
//                 onClick={handleDeleteClick}
//               >
//                 <CheckBoxIcon />
//               </IconButton>

//               <IconButton
//                 className="iconButton"
//                 aria-label="edit"
//                 style={{
//                   color: '#1769aa',
//                   background: 'white',
//                   border: 'solid #1769aa 3px',
//                 }}
//               >
//                 <EditOutlinedIcon />
//               </IconButton>
//                 {/* DeleteClick*/}
//               <IconButton
//                 className="iconButton"
//                 aria-label="delete"
//                 style={{
//                   color: '#b23c17',
//                   background: 'white',
//                   border: 'solid #b23c17 3px',
//                 }}
//                 onClick={() => handleDeleteClick}
//               >
//                 <DeleteOutlineOutlinedIcon />
//               </IconButton>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Card>
//     </>
//   );
// }