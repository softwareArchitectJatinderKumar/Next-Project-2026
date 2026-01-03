"use client";
import React from 'react';
import { List,ListItemButton,ListItemIcon,ListItemText,Collapse,Typography,Link } from '@mui/material';
import { IconChevronDown,IconChevronUp } from '@tabler/icons-react';
interface ListItem { icon?:React.ReactNode;text?:string;heading?:string;subItems?:ListItem[]; link?:string;}
interface Props { listItems:ListItem[]; contentType?:string; }
interface ListItemWrapperProps { children?: React.ReactNode; }
const ListItemWrapper:React.FC<ListItemWrapperProps>=({children})=>{
    return (<>{children}</>);
}
const NestedCollapsibleList:React.FC<Props>=({listItems,contentType})=>{
const [open, setOpen] = React.useState<boolean[]>(new Array(listItems.length).fill(true));
const handleClick=(item:number) => {
    const updatedArray = [...open];
    updatedArray[item] = !updatedArray[item];
    setOpen(updatedArray);
};
return (
    <List sx={{paddingLeft:2}}>
        {listItems?.map((item,index)=>{
        return <ListItemWrapper key={index}>{/*earlier key was set as item.text*/}
        <ListItemButton>
            {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
            <Typography variant="subtitle1" sx={{fontWeight:"bold"}}>{item.heading}</Typography>
            {!contentType && <ListItemText primary={item.text}/>}
            <Typography variant="h6">
            {contentType==="link" && <Link href={item.link} underline="none" target="_blank" rel="noopener noreferrer">{item.text}</Link>}
            </Typography>
            {item.subItems && <>{open[index]?<IconChevronUp onClick={()=>handleClick(index)}/> : <IconChevronDown onClick={()=>handleClick(index)}/>}</>}
        </ListItemButton>
        {item.subItems && <Collapse in={open[index]} timeout="auto" /*unmountOnExit*/>
        <NestedCollapsibleList listItems={item.subItems}/>
    </Collapse>}</ListItemWrapper>})}
    </List>
    )}
export default NestedCollapsibleList;