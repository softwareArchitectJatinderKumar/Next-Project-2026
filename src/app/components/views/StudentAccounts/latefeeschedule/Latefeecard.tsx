"use client"

import { Box, Chip, lighten, Tooltip, Typography, useMediaQuery, useTheme } from "@mui/material"
import { grey } from "@mui/material/colors"

const Latefeecard = ({ item, index }: { item: any, index: number }) => {
    const theme = useTheme()
    const mobileSize = useMediaQuery(theme.breakpoints.down("md"))
    return (

        <Box sx={{ m: 1, p: { xs: 1, md: 2 }, bgcolor: lighten(mobileSize ? grey[700] : theme.palette.primary.main, mobileSize ? (10 - (index + 1)) / 10 : .9), width: mobileSize ? "100%" : 250, display: "flex", flexDirection: mobileSize ? "row" : "column", gap: .5, justifyContent: "flex-start", alignItems: 'center' }}>
            <Box sx={{ p: 1, width: "100%", backgroundColor: theme => theme.palette.primary.main, display: "flex", flexDirection: mobileSize ? "row" : "column", alignItems: 'center', gap: .5 }}>
                {!mobileSize && <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: theme => theme.palette.primary.main,
                        color: theme => theme.palette.primary.contrastText,
                        borderRadius: '16px',
                        px: 1.5,

                        width: '75%',
                    }}
                >
                    <Typography variant="body1">
                        {`From`}
                    </Typography>

                    <Typography variant="body1">
                        {`To`}
                    </Typography>
                </Box>}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: theme => theme.palette.primary.main,
                        color: theme => theme.palette.primary.contrastText,
                        borderRadius: '16px',
                        px: { sm: 1.5, xs: .5 },

                        width: '100%',
                    }}
                >
                    <Typography variant="body1" textAlign={"center"}>
                        {`${item['From Date']}`}
                    </Typography>
                    <Typography variant="body1" textAlign={"center"}>
                        {`-`}
                    </Typography>
                    <Typography variant="body1" textAlign={"center"}>
                        {`${item['To Date']}`}
                    </Typography>
                </Box>
            </Box>
            <Box sx={{
                mt: { xs: 0, md: 1 },
                width: "100%", display: "grid",
                alignItems: "center",       // vertically center
                // center cell content horizontally
                gridTemplateColumns: "2fr auto",
                minHeight: '32px'

            }}>
                {item['Late Fee Charges'] !== 0 ?
                    <>
                        <Typography variant="body2" textAlign={"center"} sx={{ color: grey[700] }} >
                            {/* { mobileSize && {`No charge below ₹ ${item['From Balance']}`}} */}
                            {`${item['From Balance']} - ${item['Upto Balance'] === "UpTo Any Amount" ? " to any amount" : `₹ ${item['Upto Balance']}`}`}
                        </Typography>

                        <Tooltip title="due fee charges" color="secondary">
                            <Chip sx={{ cursor: "pointer", bgcolor: grey[700], color: grey[100] }} color='default' label={`₹ ${item['Late Fee Charges']}`} />
                        </Tooltip>
                    </> :
                    <Typography variant="body2" textAlign={"center"} sx={{ color: grey[700], width: "100%" }} >
                        {"No fee charges"}
                    </Typography>
                }

            </Box>
            
        </Box>



    )
}
export default Latefeecard
