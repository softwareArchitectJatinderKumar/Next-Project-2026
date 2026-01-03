"use client";
import React from 'react';
import { Popover,Typography,Box,Stack } from '@mui/material';
interface Message{ title: string; message: string; anchor:Element; icon?:React.ReactNode; };
const PopOver: React.FC<Message> = ({title,message,anchor,icon}) => {
return (
    <Popover sx={{ boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)' }} anchorEl={anchor} open={true} anchorOrigin={{ vertical: 'bottom', horizontal: 'left'}}>
    <Box p={2}>
    <Stack direction="row" alignItems="center" spacing={1}><Typography variant="h6" mb={1}>{title}</Typography>{icon}</Stack>
    <Typography color="textSecondary">
    {message}
    </Typography>
    </Box>
    </Popover>
)}
export default PopOver;