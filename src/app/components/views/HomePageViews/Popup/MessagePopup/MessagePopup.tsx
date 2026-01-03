
"use client";
import CloseIcon from "@mui/icons-material/Close";
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tabs,
  Tab,
  Divider,
  Button,
  Box,
  Typography,
  Badge,
} from "@mui/material";
import { IconX } from "@tabler/icons-react";
import MyMessages from "./MyMessages";
import AllMessageClient from "./AllMessage";
import MailIcon from "@mui/icons-material/Mail";
interface PopupProps {
  open: boolean;
  handleClose: () => void;
  title: string;
  count: any;
}

const MessagePopup: React.FC<PopupProps> = ({ open, handleClose, title, count }) => {
  const [tabIndex, setTabIndex] = useState(0);
  const [childValue, setChildValue] = useState<any>(null);

  const dynamicTitle = tabIndex === 0 ? "My Messages" : "All Messages";

  const handleChildValue = (value: any) => {
    setChildValue(value);
  };

  const displayCount = tabIndex === 0 ? count : childValue ?? "Loading...";

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{ sx: { width: "100%", height: "90%" } }}
      maxWidth="lg"
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {dynamicTitle}
        <IconButton
          aria-label="close"
          color="primary"
          size="small"
          sx={{ p: 0.5, ml: "auto" }}
          onClick={() => handleClose()}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Divider />

      <Box
        sx={{
          display: { lg: "flex" },
          justifyContent: { lg: "space-between" },
          alignItems: "center",

        }}
      >
        <Tabs
          value={tabIndex}
          onChange={(_, newIndex) => setTabIndex(newIndex)}
          TabIndicatorProps={{ sx: { height: 3 } }}
          sx={{ "& .MuiTab-root": { fontWeight: "bold", ml: 1 } }}
        >
          <Tab label="My Messages" />
          <Tab label="All Messages" />
        </Tabs>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
           
            pt: {lg:5,xs:3},
            px: {lg:5,xs:4}

          }}
        >

          <Badge badgeContent={displayCount} color="primary" max={999999}>
            <MailIcon color="action" />
          </Badge>

        </Box>
      </Box>

      <DialogContent sx={{ padding: 0 }}>
        {tabIndex === 0 ? (
          <MyMessages />
        ) : (
          <AllMessageClient onData={handleChildValue} />
        )}
      </DialogContent>

      <Divider />

      <DialogActions>
        <Button color="primary" onClick={handleClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MessagePopup;
