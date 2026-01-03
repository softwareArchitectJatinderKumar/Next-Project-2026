"use client"
import React from 'react';
import { Accordion,AccordionSummary,Typography,AccordionDetails, Stack } from "@mui/material";
import { IconChevronDown } from "@tabler/icons-react";
interface CollapsibleComponentProps { children: React.ReactNode; Name: string; icon?: React.ReactNode; }
const CollapsibleComponent: React.FC<CollapsibleComponentProps> = ({ children,Name,icon }) => {
  return (
    <Accordion>
    <AccordionSummary expandIcon={<IconChevronDown/>} aria-controls="panel1a-content" id="panel1a-header" >
    <Stack direction="row" spacing={1} alignItems="center">{icon}<Typography variant="h6">{Name}</Typography></Stack>
    </AccordionSummary>
    <AccordionDetails>
      {children}
    </AccordionDetails>
  </Accordion>
  );
};
export default CollapsibleComponent;