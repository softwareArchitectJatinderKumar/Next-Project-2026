"use client";
import React from "react";
import {Button,Dialog,DialogTitle,DialogContent,DialogActions,Zoom,Stack,} from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";
const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Zoom ref={ref} {...props} />;
});
interface Props {
  maxWidth: "xs" | "sm" | "md" | "lg" | "xl";
  open: boolean;
  title?: string;
  children: React.ReactNode;
  closeDialog?: (decision: boolean) => void;
  icon?: React.ReactNode;
  showCloseButton?: boolean;
}

const DialogPop: React.FC<Props> = ({open,maxWidth,title,children,closeDialog,icon,showCloseButton = true,}) => {
  const handleClose = (event: React.SyntheticEvent, reason: string) => {
    if (reason === "backdropClick") return;
    closeDialog?.(false); 
  };

  return (
    <Dialog maxWidth={maxWidth} open={open} onClose={handleClose}slots={{ transition: Transition }}>
      <DialogTitle>
        <Stack direction="row" alignItems="center">
          {icon && <>{icon}&nbsp;</>}
          {title}
        </Stack>
      </DialogTitle>
      <DialogContent>{children}</DialogContent>
      {showCloseButton && closeDialog && ( 
        <DialogActions>
          <Button color="primary" onClick={() => closeDialog(false)}>
            Close
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
};
export default DialogPop;
