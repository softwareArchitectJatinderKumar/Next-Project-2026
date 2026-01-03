"use client";
import React from 'react';
import { Dialog,DialogTitle,DialogContent,Stack,Zoom } from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>,
) {
  return <Zoom ref={ref} {...props} />;
});
interface Props{ 
    maxWidth:'xs' | 'sm' | 'md' | 'lg' | 'xl'; 
    open:boolean; 
    title?:string; 
    children:React.ReactNode; 
    icon?:React.ReactNode;
    }
const CompletionPopUp:React.FC<Props>=({open,maxWidth,title,children,icon})=>{
    return (
    <Dialog maxWidth={maxWidth} open={open} slots={{ transition: Transition }}>
    <DialogTitle><Stack direction="row" alignItems="center">{icon?<>{icon}&nbsp;</>:null}{title}</Stack></DialogTitle>
    <DialogContent>
    {children}
    </DialogContent>
    </Dialog>
    );
}
export default CompletionPopUp;