'use client'

import { CalendarMonth, Campaign, School, Sports, SportsMartialArts } from "@mui/icons-material";
import { Box, Button, Chip, Divider, lighten, Typography, useTheme } from "@mui/material";
import { set } from "lodash";
import React from "react";
import { Camp } from "./Register";
import { approvedStatus } from "./Status";

type FlexibleType = Partial<Camp> & Partial<approvedStatus>;

const RegistrationCampCard = ({ selecteditems, setSelectedItems, row, index, useFor }: { selecteditems?: Set<number>, setSelectedItems?: React.Dispatch<React.SetStateAction<Set<number>>>, row: FlexibleType, index: number, useFor: "register" | "status" }) => {

    const handleRegister = (index: number) => {

        setSelectedItems?.((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(index)) {
                newSet.delete(index);
            } else {
                newSet.add(index);
            }
            return newSet;
        });
    };
    const theme = useTheme();
    return (
        <Box sx={{ p: 1.5, bgcolor: (selecteditems?.has(index)) || useFor === "status" ? theme.palette.secondary.light : "primary.light", borderRadius: 1.5, width: useFor==="status" && !theme.breakpoints.up("sm") ? 500:"fit-content", maxWidth: useFor==="status"?410:400, minHeight: useFor==="status"?380: "fit-content", display: "grid", gridTemplateRows: "7fr auto", rowGap: 1 }}>
            <Box sx={{ p: 2, bgcolor: theme.palette.background.paper, borderRadius: 1.5, width: "100%", height: "fit-content" }}>
                <Box >
                    <Typography variant="h5" sx={{ fontWeight: "bold", p: .5, letterSpacing: 0.5, }}>{row.Name || row.CampName}</Typography>
                    <Typography variant="body2" sx={{ px: 1, letterSpacing: 0.3 }}>{row.CampDescription}</Typography>
                    {/* <Chip  label="10 Oct 2025 to 09 Dec 2025" size="small"  sx={{mt:1.5,ml:1,borderRadius:0.5,}} icon={<CalendarMonth />} /> */}
                </Box>
                <Divider sx={{ borderColor: theme.palette.grey[300], my: 1.5 }} />

                <Box sx={{ pt: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>

                    <Chip label={`${row.CampStartDate} to ${row.CampEndDate}`} size="small" sx={{ borderRadius: 0.5, bgcolor: theme.palette.primary.main, color: theme.palette.primary.contrastText, width: "fit-content", fontSize: 11 }} icon={<CalendarMonth color="inherit" />} />
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            bgcolor: theme.palette.primary.light,
                            color: theme.palette.primary.main,
                            borderRadius: 0.5,
                            p: 0.5,
                            px:1,
                            maxWidth: "fit-content", // set max width for wrapping
                            flexWrap: "wrap",
                            fontSize: 11,
                        }}
                    >
                        <SportsMartialArts sx={{ mr: 0.5, fontSize: 16 }} />
                        <Typography
                            variant="body2"
                            sx={{
                                wordBreak: "break-word",
                                lineHeight: 1.2,
                            }}
                        >
                            Game / Event - {row.EventGameName}
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ borderColor: theme.palette.grey[300], my: 1.5 }} />
                <Box sx={{ p: .5, pt: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>

                    <Chip label={`Coach - ${row.CampCoach}`} size="small" sx={{ borderRadius: 0.5, bgcolor: theme.palette.secondary.light, color: theme.palette.secondary.main, width: "fit-content", fontSize: 11 }} icon={<Sports color="inherit" />} />
                    <Chip label={`Scholarship Type - ${row.ScholarshipType}`} size="small" sx={{ borderRadius: 0.5, bgcolor: theme.palette.secondary.light, color: theme.palette.secondary.main, width: "fit-content", fontSize: 11 }} icon={<School color="inherit" />} />
                    <Chip label={`Camp Type - ${row.CampType}`} size="small" sx={{ borderRadius: 0.5, bgcolor: theme.palette.secondary.light, color: theme.palette.secondary.main, width: "fit-content", fontSize: 11 }} icon={<Campaign color="inherit" />} />

                </Box>
            </Box>
            <Box sx={{ display: "grid", gridTemplateRows: "1fr auto" }}>
                <Box sx={{ p: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>{useFor === "register" ? "Last Date of Registration - March 31, 2024" : "Camp Registered date - March 21, 2024"}</Typography>
                    {/* <Typography variant="body2" ></Typography> */}
                </Box>
                {useFor === "register" && <Button onClick={() => handleRegister(index)} variant="contained" sx={{ bgcolor: selecteditems?.has(index) ? theme.palette.secondary.main : theme.palette.primary.main, }}>{selecteditems?.has(index) ? "Registered" : "Register Now"}</Button>}
            </Box>
        </Box>
    )
}
export default RegistrationCampCard;