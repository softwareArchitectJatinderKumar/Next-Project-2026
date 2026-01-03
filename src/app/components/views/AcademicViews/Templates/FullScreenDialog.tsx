"use client";
import React from "react";
import {Dialog,AppBar,Toolbar,IconButton,Typography} from '@mui/material';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';
import { IconX } from '@tabler/icons-react';
const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>
) { return <Slide direction="up" ref={ref} {...props}/>; });
interface Prop{ open:boolean; title:string; component:React.ReactNode; closeDialog:(decision: boolean) => void; icon?:React.ReactNode; }
const FullScreenDialog: React.FC<Prop> = ({open,title,component,closeDialog,icon}) =>{
  return (
    <Dialog fullScreen open={open} onClose={()=>{closeDialog(false)}} slots={{ transition: Transition }}>
      <AppBar sx={{ position: 'relative' }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={()=>{closeDialog(false);}} aria-label="close">
            <IconX width={24} height={24} />
          </IconButton>
          <Typography ml={2} flex={1} variant="h6" component="div">
            {title}
          </Typography>
        </Toolbar>
      </AppBar>
      {component}
    </Dialog>
);
};
export default FullScreenDialog;