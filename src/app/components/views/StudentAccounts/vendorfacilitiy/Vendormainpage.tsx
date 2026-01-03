"use client"


import { Box, Chip, CircularProgress, darken, Divider, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography, useTheme } from '@mui/material'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import Headerfunction from './Headerfunction';
// import data from './data.json';
import Vendorcard from './Vendorcard';
import { blue } from '@mui/material/colors';
import { AirportShuttle, AssuredWorkload, Blender, Book, Cake, CardGiftcard, Checkroom, CoffeeMaker, ConfirmationNumber, ContentCut, Devices, DinnerDining, ElectricRickshaw, Fastfood, FitnessCenter, Icecream, LocalAtm, LocalCafe, LocalCarWash, LocalGasStation, LocalGroceryStore, LocalLaundryService, LocalShipping, MedicalServices, Newspaper, OnlinePrediction, PhoneIphone, PhotoCamera, School, Shop2, Shop2Sharp, Store, Storefront, TrainSharp } from '@mui/icons-material';
import Breadcrumb from '@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import { useSession } from 'next-auth/react';
import { getFullVenderFacilityDetail } from '@/app/actions/StudentAccounts/vendorfacilitydetails/getFullVenderFacilityDetail';
import { decryptDataforResponse } from '@/app/api/services/auth/Encrptdecrpt';
// import { toLower } from 'lodash';
// import { Catamaran } from 'next/font/google';





export default function Vendormainpage() {
    const { data: session } = useSession();
    const [finalSearch, setfinalSearch] = useState<string>("");
    const [alldata, setalldata] = React.useState<any[]>([]);
    const allcategories = useMemo(() => [...new Set(alldata.map((item) => item.Category))], [alldata]);
    const alllocation = useMemo(() => [...new Set(alldata.map((item) => item.MainLocation))], [alldata]);
    const [category, setcategory] = React.useState(null);
    const [location, setlocation] = React.useState(null);
    const isDataFetched = React.useRef(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const iconArray = [
        { catagory: "bank", icon: <AssuredWorkload /> },
        { catagory: "food", icon: <Fastfood /> },
        { catagory: "Book", icon: <Book /> },
        { catagory: "computer", icon: <Devices /> },
        { catagory: "school", icon: <School /> },
        { catagory: "store", icon: <Store /> },
        { catagory: "entertainment", icon: <ConfirmationNumber /> },
        { catagory: "garments", icon: <Checkroom /> },
        { catagory: "gift", icon: <CardGiftcard /> },
        { catagory: "gym", icon: <FitnessCenter /> },
        { catagory: "ice-cream", icon: <Icecream /> },
        { catagory: "medical", icon: <MedicalServices /> },
        { catagory: "mobile", icon: <PhoneIphone /> },
        { catagory: "saloon", icon: <ContentCut /> },
        { catagory: "photo", icon: <PhotoCamera /> },
        { catagory: "cafe", icon: <LocalCafe /> },
        { catagory: "Travel", icon: <AirportShuttle /> },
        { catagory: "vending machine", icon: <CoffeeMaker /> },
        { catagory: "atm", icon: <LocalAtm /> },
        { catagory: "mess", icon: <DinnerDining /> },
        { catagory: "news paper", icon: <Newspaper /> },
        { catagory: "beverage", icon: <Blender /> },
        { catagory: "car wash", icon: <LocalCarWash /> },
        { catagory: "courier", icon: <LocalShipping /> },
        { catagory: "E-rickshaw", icon: <ElectricRickshaw /> },
        { catagory: "bakery", icon: <Cake /> },
        { catagory: "laundry", icon: <LocalLaundryService /> },
        { catagory: "general", icon: <LocalGroceryStore /> },
        { catagory: "stationery", icon: <Storefront /> },

    ]

    let allFacilties = 0;




    const fetchData = async () => {
        try {
            if (isDataFetched.current) return;

            setLoading(true);
            setError(null);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response1 = await getFullVenderFacilityDetail(0);
            let splitValue = String(session.user.token).split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData1 = decryptDataforResponse(response1.ApiData, splitValue[1]);
            const parsedData1 = JSON.parse(decryptedData1);
            if (!Array.isArray(parsedData1)) throw new Error("Parsed data is not an array");
            setalldata(parsedData1);
            console.log(parsedData1);
        } catch (err) {
            setError("Failed to fetch messages.");
        } finally {
            setLoading(false);
            isDataFetched.current = true;
        }
    };

    useEffect(() => {
        fetchData();

    }, [session])

    // useEffect(() => {
    //     let filtered = alldata;

    //     if (category) {
    //         filtered = filtered.filter((item) => item.Category === category);
    //     }

    //     if (location) {
    //         filtered = filtered.filter((item) => item.MainLocation === location);
    //     }

    //     setrenderdata(filtered);
    //     console.log(categoriesWithIcons)
    // }, [category, location, alldata]);
    const filteredData = useMemo(() => {
        if (!alldata?.length) return [];

        return alldata
            .filter(item => !category || item.Category === category)
            .filter(item => !location || item.MainLocation === location);
    }, [alldata, category, location]);

    // useEffect(() => {
    //     setdisplaytext('');
    //     if (category) {
    //         setdisplaytext(category);
    //     }
    //     if (location) {
    //         setdisplaytext((pre) => `${pre} in ${location}`);
    //     }
    //     if (!category && !location) {
    //         setdisplaytext("All Facilities");
    //     }


    // }, [category, location])

    const displaytext = useMemo(() => {
        let text = ""
        if (category) {
            text = category
        }
        if (location) {
            text = `${text} in ${location}`
        }
        if (!category && !location) {
            text = "All Facilities"
        }
        return text
    }, [category, location])

 

    const theme = useTheme();

   


    // function handleSearch(search: string) {
    //     const normalize = (str: string) =>
    //         str.toLowerCase().replace(/\s+/g, ""); // removes all spaces
    //     const searchInLowercase = normalize(search.toLowerCase());
    //     const filtered = alldata.filter((item) => Object.values({ ...item }).some((value) => typeof value === "string" && normalize(value.toLowerCase()).includes(searchInLowercase)));
    //     setrenderdata(filtered);
    //     window.scrollTo({ top: 0, behavior: 'instant' }); // or 'auto'

    // }

    const searchfiltered = useMemo(() => {
        const normalize = (str: string) =>
            str.toLowerCase().replace(/\s+/g, ""); // removes all spaces
        const searchInLowercase = normalize(finalSearch.toLowerCase());
        const filtered = alldata.filter((item) => Object.values({ ...item }).some((value) => typeof value === "string" && normalize(value.toLowerCase()).includes(searchInLowercase)));
        return filtered;
    }, [alldata, finalSearch]);

    const showSearch = !!finalSearch;
    const finalRenderData = showSearch ? searchfiltered : filteredData;

    return (

        <>
            {
                !loading ? (
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>

                        <Breadcrumb title={'Vendor Facilities in the Campus'} items={[ { title: "Home", to: "/dashboard" }]} />
                        <Headerfunction setfinalSearch={setfinalSearch} allcategories={allcategories} alllocation={alllocation} category={category} location={location} setcategory={setcategory} setlocation={setlocation} />

                        <Box sx={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'space-around', flexWrap: "wrap", gap: 3 }}>
                            {
                                Object.entries(finalRenderData.reduce((acc: Record<string, any[]>, item: any) => { (acc[item.Category] = acc[item.Category] || []).push(item); return acc }, {} as Record<string, any[]>)).map(([Catagory, item], key) => (
                                    <Box key={key} sx={{ borderRadius: 1, width: '100%', height: 'auto', p: 2, pb: 4, bgcolor: theme.palette.background.paper, display: 'flex', flexDirection: 'column', alignItems: "flex-end", justifyContent: 'space-around', flexWrap: "wrap", gap: 2 }}>
                                        <Box sx={{ p: 1, width: '100%', height: 'auto', display: 'flex', justifyContent: 'space-between', flexWrap: "wrap", alignItems: "center" }}>

                                            <Typography
                                                variant="h4"
                                                sx={{
                                                    bgcolor: theme.palette.background.paper,
                                                    px: { xs: 1, md: 3 },
                                                    py: 1.5,
                                                    fontWeight: 700,
                                                    letterSpacing: 0.5,
                                                    borderRadius: 1,

                                                }}
                                            >
                                                {(allFacilties++) === 0 && displaytext}
                                            </Typography>
                                            <Chip label={` |  ${Catagory}`} color='secondary' sx={{ letterSpacing: 1, px: 1.2, py: 2, fontSize: 15, borderRadius: .7 }} icon={iconArray.filter((item) => Catagory.toLowerCase().includes(item.catagory.toLowerCase()))[0]?.icon || <Shop2 />} />
                                        </Box>

                                        {/* <Box sx={{ p: 2, width: '100%', height: 'auto', display: 'flex', justifyContent: 'flex-end', flexWrap: "wrap", }}>

                                    </Box> */}
                                        <Box sx={{
                                            width: '100%', height: 'auto', display: 'flex', justifyContent: 'space-around', flexWrap: "wrap", gap: { xs: 1.5, md: 7 },
                                        }}>
                                            {item.map((item, index) => <Vendorcard key={index} data={item} />)}
                                        </Box>
                                    </Box>
                                ))
                            }
                        </Box>

                    </Box>
                ) : <CircularProgress sx={{ position: 'absolute', top: '50%', left: '50%' }} />
            }
        </>
    )
}


