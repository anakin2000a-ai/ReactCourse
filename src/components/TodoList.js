import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';

import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import Todo from './Todo';

export default function TodoList() {
    const [alignment, setAlignment] = React.useState('left');

    const handleAlignment = (event, newAlignment) => {
        setAlignment(newAlignment);
    };

    return (
        <>
            <CssBaseline />
            <h1 style={{fontFamily:"A",fontWeight: "100"}}>hello</h1>
            <Container maxWidth="sm">
                <Card sx={{ minWidth: 275 }}>
                    <CardContent>
                        <Typography variant="h5">
                            my tasks
                        </Typography>
                    

                        <Divider light />

                        <ToggleButtonGroup style={{marginTop:"30px"}}
                            value={alignment}
                            exclusive
                            onChange={handleAlignment}
                            aria-label="text alignment"
                        >
                            <ToggleButton value="left" aria-label="left aligned">
                               الكل
                            </ToggleButton>

                            <ToggleButton value="center" aria-label="centered">
                               المنجز
                            </ToggleButton>

                            <ToggleButton value="right" aria-label="right aligned">
                                غير المنجز
                            </ToggleButton>

                        </ToggleButtonGroup>
                        <Todo />

                    </CardContent>

                
                </Card>

            </Container>
        </>
    );
}