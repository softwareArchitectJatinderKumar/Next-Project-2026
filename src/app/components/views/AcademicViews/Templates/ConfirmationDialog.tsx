"use client";
import React from 'react';
import { Button,Dialog,DialogTitle,DialogContent,DialogContentText,DialogActions,Zoom, Stack } from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>,
) {
  return <Zoom ref={ref} {...props} />;
});
interface Props{ open:boolean;title:string;context:string;decide:(decision: boolean) => void;icon?:React.ReactNode;}
const ConfirmationDialog:React.FC<Props>=({open,title,context,decide,icon})=>{
    const handleClose=(event: React.SyntheticEvent, reason: string)=>{
        if (reason === "backdropClick") {return;}
        decide(false);
    }
return (
    <Dialog open={open} slots={{ transition: Transition }} onClose={handleClose}>
    <DialogTitle><Stack direction="row" alignItems="center">{icon?<>{icon}&nbsp;</>:null}{title}</Stack></DialogTitle>
    <DialogContent>
    <DialogContentText>{context}</DialogContentText>
    </DialogContent>
    <DialogActions>
    <Button color="success" onClick={()=>{decide(true)}}>Confirm</Button>
    <Button color="error" onClick={()=>{decide(false)}}>Discard</Button>
    </DialogActions>
    </Dialog>
);}
export default ConfirmationDialog;
