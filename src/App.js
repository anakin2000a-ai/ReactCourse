import './App.css';
import Materia from './Material';
import LetterAvatars from './LetterAvatars';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { green, purple } from '@mui/material/colors';
import GridTest from './GridTest'
import Accordion from './Accordion'
import Container from '@mui/material/Container';

 const theme = createTheme({
    palette: {
      primary: {
        main: purple[500],
      },
      secondary: {
        main: green[500],
      },
    },
});

// const darkTheme = createTheme({
//   palette: {
//     mode: 'dark',
//   },
// });

// export default function App() {
//   return (
//     <ThemeProvider theme={darkTheme}>
//       <CssBaseline />
//       <main>This app is using the dark mode</main>
//     </ThemeProvider>
//   );
// }

function App() {
  
  
  return (
    <ThemeProvider theme={theme}>
      <div className="App" style={{ fontSize: "30px", marginTop:"50px" }}>
        {/* <Materia/>
        <LetterAvatars/> */}
        <Container maxWidth="sm">


        <Accordion/>
        </Container>
        {/* <GridTest/> */}
      </div>
    </ThemeProvider>
      
    
  

  );
}

export default App;