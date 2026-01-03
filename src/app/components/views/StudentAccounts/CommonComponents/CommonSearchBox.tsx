import { Box, Button, InputAdornment, TextField, Typography } from "@mui/material";
import React, { useEffect } from "react";


type CommonSearchBoxProps = {
    searchvalue?: string;
    wholeValue?: any[];
    setSearchItems?: (items: any[]) => void;
    placeHolder?: string;
    searchItems?:any[]
}


const CommonSearchBox = ({searchItems, wholeValue, setSearchItems, placeHolder }: CommonSearchBoxProps) => {

    const [searchValue, setSearchValue] = React.useState<string>("");
   const filtered=[];
    const handleSearch = (value: string) => {
        const filtered = wholeValue?.filter(eachObj =>
            Object.values(eachObj).some(val =>
                String(val).toLowerCase().includes(value.toLowerCase())
            )
        );
        setSearchItems?.(filtered || []);
        console.log("filtered data", filtered);
    }

    useEffect(() => {

        const clearIntervalId = setTimeout(() => {
            handleSearch(searchValue);
        }, 1000);

        return () => clearTimeout(clearIntervalId);
        // //
        // handleSearch(searchValue);
    }, [searchValue]);
    return (
        <Box sx={{width:"100%",display:"flex",gap:3}}>

            <TextField
                value={searchValue}
                onChange={(e) => {
                    setSearchValue(e.target.value);

                }}
                placeholder={placeHolder || "Search..."}
                variant="outlined"
                sx={{flex:1}}
                
           
      
            />
            <Button sx={{width:"max-content"}} onClick={()=>setSearchValue('')}>Reset Search</Button>
        </Box>
    );
};

export default CommonSearchBox;