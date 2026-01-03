"use client";
import React from 'react';
import {
  Button, Dialog, DialogTitle, DialogContent,
  DialogActions, Stack
} from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import Slide from '@mui/material/Slide';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

interface Props {
  maxWidth: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  open: boolean;
  title: string;
  children: React.ReactNode;
  closeDialog: (decision: boolean) => void;
  icon?: React.ReactNode;
}

const DialogWidth: React.FC<Props> = ({
  open, maxWidth, title, children, closeDialog, icon
}) => {
  const handleClose = (event: React.SyntheticEvent, reason: string) => {
    if (reason === "backdropClick") return;
    closeDialog(false);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={maxWidth}
      fullWidth 
      slots={{ transition: Transition }}
      slotProps={{
    paper: {
      sx: {
        p: 1,
          width: "100%",
          maxWidth: "1400px !important",
      }
    }
  }}
      
    >
      <DialogTitle>
        <Stack direction="row" alignItems="center">
          {icon && <>{icon}&nbsp;</>}
          {title}
        </Stack>
      </DialogTitle>

      <DialogContent dividers sx={{ maxHeight: "70vh" }}>
        {children}
      </DialogContent>

      <DialogActions>
        <Button color="error" onClick={() => closeDialog(false)}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogWidth;
