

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

} from "@mui/material";
import UpcomingEvents from "./UpcomingEvents";
import EventsHistory from "./EventsHistory";

interface PopupProps {
  open: boolean;
  handleClose: () => void;
  title: string;
  count: any;
}

const AllEventsTabs: React.FC<PopupProps> = ({ open, handleClose, title, count }) => {
  const [tabIndex, setTabIndex] = useState(0);
  const [childValue, setChildValue] = useState<any>(null);

  const dynamicTitle = tabIndex === 0 ? "Upcoming Events" : "Events History";
  const displayCount = tabIndex === 0 ? count : childValue ?? "Loading...";

  const handleChildValue = (value: any) => {
    setChildValue(value);
  };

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

      {/* Tabs & Legends */}
      <Box
        sx={{
          display: { lg: "flex" },
          justifyContent: { lg: "space-between" },
          alignItems: "center",
          px: 2,
          pt: 2,
        }}
      >
        <Tabs
          value={tabIndex}
          onChange={(_, newIndex) => setTabIndex(newIndex)}
          TabIndicatorProps={{ sx: { height: 3 } }}
          sx={{ "& .MuiTab-root": { fontWeight: "bold", ml: 1 } }}
        >
          <Tab label="Upcoming Events" />
          <Tab label="Events History" />
        </Tabs>

        <Box
          sx={{
            // ✅ Ensures full flex centering on mobile
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", lg: "flex-start" }, // ✅ Center on mobile
            justifyContent: { lg: "flex-start", xs: "center" }, // ✅ Center on mobile
            textAlign: { xs: "center", lg: "left" }, // ✅ Ensures text aligns in center on mobile
            mr: { lg: 2, xs: 0 },
            mt: { xs: 2 },
            mb: { xs: 1, lg: 0 },
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontSize: "13px",
              display: "flex",
              flexWrap: "wrap", // ✅ Allows wrap on smaller screens
              justifyContent: "center",
              alignItems: "center",
              gap: 1, // optional for spacing
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                width: "20px",
                height: "15px",
                backgroundColor: "green",
                border: "1px solid green",
                borderRadius: "100%",
                marginRight: "5px",
              }}
            />
            High

            <Box
              sx={{
                width: "20px",
                height: "15px",
                backgroundColor: "yellow",
                border: "1px solid yellow",
                borderRadius: "100%",
                margin: "0 5px",
              }}
            />
            Moderate

            <Box
              sx={{
                width: "20px",
                height: "15px",
                backgroundColor: "blue",
                border: "1px solid blue",
                borderRadius: "100%",
                margin: "0 5px",
              }}
            />
            Average
          </Typography>

          {/* <Typography
            variant="body1"
            sx={{
              fontSize: "12px",
              textAlign: { xs: "center", lg: "left" }, // ✅ Centers this line too on mobile
              marginTop: 1,
            }}
          >
            Impact legends are in terms of Celebrity/ Guest/ Participants and Audience present
          </Typography> */}
        </Box>

      </Box>

      {/* Tabs search */}


      {/* Content */}
      <DialogContent sx={{ padding: 2 }}>
        {tabIndex === 0 ? (
          <UpcomingEvents
            open={false}
            handleClose={() => { }}
            title=""
          />
        ) : (
          <EventsHistory
            open={true}
            handleClose={() => { }}
            title=""
          />
        )}
      </DialogContent>

      <Divider />

      <DialogActions >


        <Button color="primary" onClick={handleClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AllEventsTabs;


