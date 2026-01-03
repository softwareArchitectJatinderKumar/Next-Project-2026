import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { Autocomplete, useTheme } from "@mui/material";
import { Box, TextField, FormControl, InputLabel, Select, MenuItem, Button } from "@mui/material";
import React, { useEffect } from "react";


export default function Headerfunction({ setfinalSearch, handleSearch, allcategories, alllocation, category, location, setcategory, setlocation }: any) {
    const theme = useTheme();
    const [search, setSearch] = React.useState('');

    useEffect(() => {
        const delayDebounce = setTimeout(() => {

            setfinalSearch(search);

        }, 2000);

        return () => clearTimeout(delayDebounce); // Clear timeout if user types again
    }, [search]);

    useEffect(() => {
        if (!search) {
            return;
        }
        setSearch('');
    }, [category, location]);

    return (
        <>

            <Box sx={{ zIndex: { xs: 1099, md: 100 }, position: "sticky", top: { xs: "80px", md: "0" }, flexWrap: 'wrap', gap: { xs: 1, md: 3 }, width: '100%', height: 'auto', bgcolor: 'background.paper', p: 1.5, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                {/* Left: Search Box */}
                <TextField
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{ fontSize: '21rem', width: { xs: '100%', md: '50%' }, borderWidth: { xs: 2, md: 0 }, }}
                    placeholder='"popcorn"  "Saloon"  "Kitchen"....'
                    variant="outlined"

                />

                {/* Right: Category and Location Select Boxes */}
                <Box
                    sx={{
                        width: "auto",
                        display: 'grid',
                        gridTemplateColumns: '2fr 2fr 1fr',
                        alignItems: 'center',
                        gap: { xs: 1, md: 2 },
                    }}
                >
                    {/* Category Autocomplete */}
                    <Autocomplete
                        value={category}
                        options={allcategories}
                        renderInput={(params) => <TextField {...params} label="Category" variant="outlined" />}
                        size="small"
                        onChange={(event, newValue) => {
                            setcategory(newValue);
                        }}
                    />

                    {/* Location Autocomplete */}
                    <Autocomplete

                        value={location}
                        options={alllocation}
                        renderInput={(params) => <TextField {...params} label="Location" variant="outlined" />}
                        size="small"
                        sx={{ heght: '100%' }}
                        onChange={(event, newValue) => {
                            setlocation(newValue);
                        }}
                    />

                    <Button
                        variant="contained"
                        sx={{
                            bgcolor: theme.palette.primary.main,
                            color: theme.palette.primary.contrastText,
                        }}
                        onClick={() => {
                            setcategory(null);
                            setlocation(null);
                            setSearch('');
                        }}
                    >
                        Reset
                    </Button>
                </Box>


            </Box >


        </>
    )
}