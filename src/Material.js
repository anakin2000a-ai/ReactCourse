import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };
 
export default function Material() {
  return (
    <>
    <Stack direction="row" spacing={2}>
      <Button  onClick={() => {
            alert('clicked');
        }}     color="secondary">Secondary</Button>
      <Button variant="contained" color="primary">
        primary
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>
      <Button variant="outlined" style={{backgroundColor:"#7e57c2"}} size="large">
        Error
      </Button>
        <div>
      <Checkbox {...label} defaultChecked />
      <Checkbox {...label} />
      <Checkbox {...label} disabled />
      <Checkbox {...label} disabled checked />
    </div>
    </Stack>
    <Stack spacing={1} sx={{ alignItems: 'center' }}>
      <Stack direction="row" spacing={1}>
        <Chip label="primary" color="primary" />
        <Chip label="success" color="success" />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Chip label="primary" color="primary" variant="outlined" />
        <Chip label="success" color="success" variant="outlined" />
      </Stack>
    </Stack>
    </>
  );
}