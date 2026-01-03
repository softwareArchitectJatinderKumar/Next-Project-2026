"use client";
import React, { useEffect, useState } from "react";
import {List,ListItemButton,ListItemIcon,Typography,Collapse,ListItemText,} from "@mui/material";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
interface ListItem {icon?: React.ReactNode;heading?: string;headingIcon?: React.ReactNode;text?: string[]; headingOpen?: string; headingClosed?: string; }
interface Props {listItems: ListItem[];timeout?: number;showIndex?: boolean;allBold?: boolean;}
const CustomCollapsibleList: React.FC<Props> = ({listItems,timeout,showIndex,allBold,}) => {
  const [openStates, setOpenStates] = useState<boolean[]>(
    Array(listItems.length).fill(true)
  );
  const handleClick = (index: number) => {
    const updatedArray = [...openStates];
    updatedArray[index] = !updatedArray[index];
    setOpenStates(updatedArray);
  };
  useEffect(() => {
    if (timeout) {
      const timer = setTimeout(() => {
        setOpenStates(new Array(listItems.length).fill(false));
      }, timeout);
      return () => clearTimeout(timer);
    }
  }, [listItems.length, timeout]);
  return (
    <List sx={{ paddingLeft: 1 }}>
      {listItems.map((item, index) => (
        <List key={index} disablePadding>
          <ListItemButton onClick={() => handleClick(index)}>
            {item.headingIcon && (
              <ListItemIcon sx={{ minWidth: 36 }}>{item.headingIcon}</ListItemIcon>
            )}
            <ListItemText primary={
                <Typography variant="subtitle1"sx={{ fontWeight: "bold", fontSize: "15px" }}> {openStates[index]
                    ? item.headingOpen || item.heading
                    : item.headingClosed || item.heading} 
                </Typography>
              }
            />
            {openStates[index] ? <IconChevronUp /> : <IconChevronDown />}
          </ListItemButton>
          <Collapse in={openStates[index]} timeout="auto" >
            {item.text?.map((text, tIndex) => (
              <ListItemButton key={tIndex}>
                {item.icon && <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>}
                <Typography variant="body2" sx={{ fontWeight: allBold ? "bold" : "normal" ,}}>
                  {showIndex ? `${tIndex + 1}. ` : ""}{text}
                </Typography>
              </ListItemButton>
            ))}
          </Collapse>
        </List>
      ))}
    </List>
  );
};
export default CustomCollapsibleList;
