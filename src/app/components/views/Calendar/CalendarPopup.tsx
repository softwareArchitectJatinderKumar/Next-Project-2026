


"use client";
import React from "react";
import {
  Button,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Box,
  Drawer,
  Typography,
  Card,
  CardContent,
} from "@mui/material";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import { IconCalendar, IconX } from "@tabler/icons-react";

interface PopupProps {
  open: boolean;
  handleClose: () => void;
  title: string;
  data: any;
  holiDaySelect: any;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const CalendarPopup: React.FC<PopupProps> = ({
  open,
  handleClose,
  title,
  data,
  holiDaySelect,
  drawerOpen,
  setDrawerOpen,
}) => {
  const descriptionElementRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (open) {
      descriptionElementRef.current?.focus();
    }
  }, [open]);


  
  return (
    <Box>
      {/* Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        transitionDuration={{ enter: 500, exit: 500 }}
        sx={{
          zIndex: (theme) => theme.zIndex.modal + 10,
          "& .MuiDrawer-paper": {
            width: { lg: "30%", xs: "90%" },
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {title}
          <IconButton onClick={handleClose} size="small" sx={{ ml: 2 }}>
            <IconX color="#FF8488" size={24} />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Scrollbar sx={{ height: "100%", px: 2, py: 2 }}>
            {data?.map((week: any, weekIndex: number) => (
              <Box key={weekIndex} sx={{ mb: 0 }}>
                {week.days
                  ?.filter((day: any) => {
                    if (!day.entryType) return false;
                    return day.entryType
                      .split(",")
                      .map((val: string) => val.trim().toLowerCase())
                      .includes("holiday");
                  })
                  .map((day: any, dayIndex: number) => {
                    const isSelected =
                      holiDaySelect?.date &&
                      holiDaySelect.date === day.date;

                    return (
                      <Box
                        key={dayIndex}
                        // onClick={() => setHolidaySelect(day)}
                        sx={{
                          mb: 3,
                          borderRadius: 1,
                          // boxShadow: isSelected ? 6 : 2,
                          // transform: isSelected ? "scale(1.02)" : "scale(1)",
                          border: isSelected
                            ? "2px solid #1976d2"
                            : "1px solid transparent",
                          cursor: "pointer",
                          // transition: "0.2s ease-in-out",
                          // "&:hover": { boxShadow: 6, transform: "scale(1.01)" },
                        }}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <IconCalendar
                            color={isSelected ? "#1976d2" : "#555"}
                            size={22}
                          />
                          <Box>
                            <Typography variant="body1" fontWeight="bold">
                              {day.dayName},  {day.date.split("-").reverse().join("-")}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{fontSize:"13px"}}>
                              {day.label}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
              </Box>
            ))}
          </Scrollbar>
        </DialogContent>

        <DialogActions>
          <Button color="primary" onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Drawer>
    </Box>
  );
};

export default CalendarPopup;
