import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function Material() {
  return (
    <Stack direction="row" spacing={2}>
      <Button  onClick={() => {
            alert('clicked');
        }}     color="secondary">Secondary</Button>
      <Button variant="contained" color="success">
        Success
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>
      <Button variant="outlined" style={{backgroundColor:"#7e57c2"}} size="large">
        Error
      </Button>
    </Stack>
  );
}