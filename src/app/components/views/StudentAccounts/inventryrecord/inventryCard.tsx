import { Check, CheckCircle, ArrowDownward, ArrowUpward } from "@mui/icons-material"
import { Box, Chip, lighten, Typography, useMediaQuery, useTheme } from "@mui/material"
import { grey } from "@mui/material/colors"
import { useState } from "react"


const InventryCard = ({ item, number }: any) => {
    const theme = useTheme()
    const xs = useMediaQuery("(max-width:600px)")
    const [expanded, setExpanded] = useState(false)

    return (
        <Box sx={{ mb: { xs: 1, md: 2 }, width: { xs: "100%", md: 350 },minWidth:{xs:"auto",md:280},maxWidth:{xs:"auto",md:400}, display: "grid", gridTemplateRows: "auto auto", rowGap: .5, height: 'auto' }}>
            <Box
                onClick={() => setExpanded(!expanded)}
                sx={{
                    letterSpacing: 1,
                    p: 1.5,
                    borderRadius: 0.5,
                    textAlign: "center",
                    color: theme.palette.primary.contrastText,
                    bgcolor: theme.palette.primary.main,
                    height: 80,
                    display: "flex",
                    gap: .6,
                    flexDirection: { xs: "row", md: "column" },
                    justifyContent: { xs: "space-between", md: "center" },
                    alignItems: "center",
                }}
            >
                <Typography variant="h5" sx={{ lineHeight: 1.2 }}>
                    {item.ItemName}
                </Typography>

                {!xs && (
                    <Typography
                        variant="caption"
                        sx={{
                            color: "rgba(255,255,255,0.8)",
                            fontWeight: 300,
                            letterSpacing: 1,
                            lineHeight: 1
                        }}
                    >
                        item code - {item.ItemCode}
                    </Typography>
                )}

                {xs && (expanded ? <ArrowUpward /> : <ArrowDownward />)}
            </Box>

            {(!xs || expanded) && (
                <Box sx={{ gap: .5, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                    <Box
                        sx={{
                            gap: 2,
                            p: 1,
                            pt: 1.5,
                            width: "100%",
                            bgcolor: lighten(theme.palette.primary.main, .7),
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }}
                    >
                        <Box
                            sx={{
                                width: "95%",
                                p: 0,
                                display: "flex",
                                gap: 1,
                                flexDirection: { xs: "column", md: "row" },
                                justifyContent: "space-between",
                                alignItems: { xs: "flex-start", md: "center" }
                            }}
                        >
                            {xs && (
                                <Chip
                                    label={`Item Code - ${item.ItemCode}`}
                                    variant="filled"
                                    size="small"
                                    sx={{
                                        bgcolor: theme.palette.primary.light,
                                        textAlign: "left",
                                        color: theme.palette.grey[600],
                                        borderRadius: .5,
                                        width: "100%",
                                        letterSpacing: .5,
                                        justifyContent: "flex-start"
                                    }}
                                />
                            )}
                            <Chip
                                label={`${item.ItemType}`}
                                size="small"
                                icon={<CheckCircle />}
                                sx={{
                                    letterSpacing: .5,
                                    maxWidth: "fit-content",
                                    borderRadius: .5,
                                    bgcolor: theme.palette.primary.light,
                                    color: theme.palette.grey[600],
                                    float: 'left'
                                }}
                            />
                            <Typography variant="body2" color="textPrimary" sx={{ width: "fit-content", letterSpacing: .5 ,color:grey[800]}}>
                                UOM - {item.UOM}
                            </Typography>
                        </Box>

                        <Box sx={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", columnGap: .3 }}>
                            <Box sx={{ borderRadius: 1, flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                                <Typography variant="body2" align="center" sx={{ Width: "100%", py: 1, px: 2.5, borderRadius: .5, color: theme.palette.primary.contrastText, bgcolor: lighten(theme.palette.primary.main, .2) }}>
                                    <b>{item.ReceivedQty}</b>
                                </Typography>
                                <Typography variant="caption" component="span" sx={{color:grey[800]}}align="center">Received</Typography>
                            </Box>
                            <Box sx={{ borderRadius: 1, flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                                <Typography variant="body2" align="center" sx={{ Width: "100%", py: 1, px: 2.5, borderRadius: .5, color: theme.palette.primary.contrastText, bgcolor: lighten(theme.palette.primary.main, .2) }}>
                                    <b>{item.ReturnedQty}</b>
                                </Typography>
                                <Typography variant="caption" component="span" sx={{color:grey[800]}}align="center">Returned</Typography>
                            </Box>
                            <Box sx={{ borderRadius: 1, flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                                <Typography variant="body2" align="center" sx={{ Width: "100%", py: 1, px: 2.5, borderRadius: .5, color: theme.palette.primary.contrastText, bgcolor: lighten(theme.palette.primary.main, .2) }}>
                                    <b>{item.BalanceQty}</b>
                                </Typography>
                                <Typography variant="caption" component="span"sx={{color:grey[800]}} align="center">Balance</Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            )}
        </Box>
    )
}

export default InventryCard