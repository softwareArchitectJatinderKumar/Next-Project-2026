import { ArrowDownward, ArrowForward, ArrowForwardIos, ChevronRight, ExpandLess, ExpandLessOutlined, ExpandMore, ExpandMoreRounded, Forward, KeyboardArrowDown, KeyboardArrowRight, LocationCity, LocationOn, LocationOnOutlined, Settings } from "@mui/icons-material";
import { Box, Chip, darken, Divider, lighten, Typography, useMediaQuery, useTheme } from "@mui/material";
import { grey } from "@mui/material/colors";
import React from "react";
import { useEffect } from "react";



export default function Vendorcard({ data }: any) {

    const [expanded, setExpanded] = React.useState(false);
    const theme = useTheme();
    const xs = useMediaQuery("(max-width: 600px)");
    function fullyDecode(str: string) {
        const el = document.createElement('textarea');
        let prev = str;
        let decoded = str;

        do {
            prev = decoded;
            el.innerHTML = prev;
            decoded = el.value;
        } while (decoded !== prev); // stop when no further decoding happens

        return decoded;
    }

    return (

        <Box sx={{ bgcolor: theme.palette.primary.light, display: "flex", flexDirection: "column", justifyContent: "space-between", width: 380, gap: 3, p: { xs: .7, md: 1.2 }, }}>
            <Box sx={{ width: "100%", height: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box sx={{ width: "auto", flex: 1, px: 1, py: 1, display: "flex", flexDirection: { xs: "column", md: "row" }, gap: { xs: 1, md: 2 }, justifyContent: "space-between" }}>
                    <Typography sx={{ fontWeight: 600, fontSize: 20 }}>{fullyDecode(data.Name)}</Typography>
                    <Chip
                        color="primary"
                        label={data.SubLocation}
                        size="small"
                        icon={<LocationOn fontSize="small" />}
                        // sx={{
                        //     fontWeight: 500,
                        //     borderRadius: 0.51,
                        //     width: "fit-content",
                        //     height: "auto",
                        //     p: .31,
                        //     whiteSpace: "normal", // allows text wrapping
                        //     lineHeight: 1.2,
                        //     '.MuiChip-label': {
                        //         display: 'block',
                        //         whiteSpace: 'normal',
                        //     },
                        // }}
                        sx={{
                            fontWeight: 500,
                            borderRadius: 0.51,
                            width: "fit-content",
                            p: .3,
                            height: 'auto',
                            '.MuiChip-label': {
                                display: 'block',
                                whiteSpace: 'normal',

                            },
                        }}

                    />
                </Box>

                {xs && (
                    <Box
                        component="span"
                        onClick={() => setExpanded(prev => !prev)}
                        sx={{ cursor: 'pointer', pr: 1, display: 'flex', alignItems: 'center' }}
                    >
                        {expanded ? <ExpandLessOutlined fontSize="large" sx={{ color: theme.palette.primary.main }} /> : <ExpandMoreRounded fontSize="large" sx={{ color: theme.palette.primary.main }} />}
                    </Box>
                )}
            </Box>
            {(!xs || expanded) &&
                <Box
                    sx={{
                        borderRadius: 1,
                        bgcolor: "transparent",
                        height: "auto",
                        minHeight: 50,
                        maxHeight: 100,
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",

                    }}
                >
                    <Typography variant="body2" color={theme.palette.grey[600]} sx={{ color: theme.palette.grey[100], borderRadius: .5, ml: 2, bgcolor: lighten(theme.palette.primary.main, .2), fontWeight: 500, px: 1, borderEndStartRadius: 0, borderEndEndRadius: 0, letterSpacing: .5 }}>Items/facilities offered</Typography>
                    <Box
                        sx={{
                            boxShadow: `inset ${theme.shadows[1]}`,
                            borderRadius: 1,
                            bgcolor: theme.palette.background.paper,
                            overflow: "auto",
                            height: "100%",
                            width: "100%",
                            flexWrap: "wrap",
                            p: 1,
                            display: "flex",
                            gap: 0.5,
                            alignItems: "flex-start",
                            '&::-webkit-scrollbar': {
                                width: '4px',
                            },
                            '&::-webkit-scrollbar-track': {
                                backgroundColor: 'transparent',
                            },
                            '&::-webkit-scrollbar-thumb': {
                                backgroundColor: darken(theme.palette.background.default, .1),
                                borderRadius: '4px',
                                minHeight: 20,
                            },
                            '&::-webkit-scrollbar-thumb:hover': {
                                backgroundColor: theme.palette.primary.main,
                            },
                        }}
                    >
                        {data.ItemsOrFacilities ? data.ItemsOrFacilities.split(",").map((item: string, index: number) => (

                            <Chip label={item.trim()} sx={{ borderRadius: .4, p: .3 }} size="small" key={index}></Chip>
                        )) :
                            <Typography
                                variant="h3"
                                sx={{
                                    width: '100%',

                                    textAlign: 'center',
                                    fontWeight: 500,
                                    color: theme.palette.grey[400],
                                    fontSize: '.8rem',

                                    mt: 1,
                                }}
                            >
                                {"No details available"}
                            </Typography>
                        }
                    </Box>
                </Box>}


        </Box>

    )
}