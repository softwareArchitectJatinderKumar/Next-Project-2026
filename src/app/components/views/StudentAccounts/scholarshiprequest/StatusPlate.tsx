import { Download, Downloading, Gradient } from "@mui/icons-material"
import { Box, Chip, Divider, List, ListItem, ListItemText, Typography } from "@mui/material"
import { ScholarshipRecord } from "./RequestStatus"
import { useRef, useState } from "react"
import { useSession } from 'next-auth/react';
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/studentrequest/commonGetAPIs";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";







const StatusPlate = ({ status, key, registrationNumber }: { status: ScholarshipRecord, key: number, registrationNumber: number }) => {

    const alreadyfetchFileDownloadStringRef = useRef(false);
    const [loading, setLoading] = useState(false);
    const { data: session } = useSession();

    const handleDownload = async () => {
        setLoading(true);
        try {
            // Directly hit the file server instead of Next.js API
            const fileDocument = await fetchingFileDownloadString();
            console.log(fileDocument);

            const fileUrl = `https://files.lpu.in/${encodeURI(fileDocument)}/${encodeURIComponent(status.Certificate)}`;
            console.log(fileUrl)
            const response = await fetch(fileUrl, { method: "GET" });
            if (!response.ok) {
                throw new Error("Failed to download file");
            }

            const blob = await response.blob();

            // Create temporary link for download
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = status.Certificate; // <-- your chosen name
            link.click();

            // Clean up
            URL.revokeObjectURL(link.href);
        } catch (err) {
            console.error("Download failed:", err);
        }
        finally {
            setLoading(false);
        }
    };


    const fetchingFileDownloadString = async () => {

        if (alreadyfetchFileDownloadStringRef.current)
            return;

        const formData = {
            VId: registrationNumber
        }

        try {

            if (!session?.user?.token) throw new Error("Session token is missing");
            const response = await CommonGetAPIs(formData, "GetScholarshipMidWayDocuments");
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            return (parsedData[0]?.PropertyValue)
        } catch (error) {
            console.log(error);
        }
        finally {

            alreadyfetchFileDownloadStringRef.current = true;
        }

    }





    return (
        <Box
            sx={{
                p: 3,
                width: { md: "90%", lg: "100%" },
                minHeight: 500,
                display: "flex",
                flexDirection: "column",
                gap: 3,
                alignItems: "center",
                justifyContent: "flex-start",
                bgcolor: "linear-gradient(145deg, #E3F2FD, #F3E5F5)", // soft gradient
                borderRadius: 2,
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
            }}
        >
            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                <Chip label={`Ref No - ${status.RequestId}`} color="primary" />
                <Chip onClick={handleDownload} component={"button"} label={`Achievement Certificate`} color="success" icon={loading ? <Downloading /> : <Download />} />
            </Box>

            {/* Title Section */}

            <Box sx={{ display: "grid", gridTemplateColumns: "3fr 4fr", columnGap: "1fr" }}>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",

                        gap: 2,
                        p: 2,
                        textAlign: "center",
                        bgcolor: "background.paper",
                        borderRadius: 3,
                        // boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
                    }}
                >
                    <Typography
                        variant="h4"
                        color="primary.main"
                        sx={{
                            fontWeight: 700,
                            letterSpacing: 0.5,
                        }}
                    >
                        Event Game: {status.EventGameName}
                    </Typography>

                    <Typography
                        variant="h6"
                        color="text.primary"
                        sx={{
                            fontWeight: 600,
                        }}
                    >
                        Event Name: {status.EventName}
                    </Typography>

                    <Divider sx={{ width: "90%", borderColor: "grey.300", height: "2px" }} />

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ fontWeight: 500 }}
                    >
                        Venue: {status.EventVenue}
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ fontWeight: 500 }}
                    >
                        {`Scholarship Type: ${status.ScholarshipType}`}
                    </Typography>
                     <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ fontWeight: 500, textAlign: "left" }}
                    >
                        {`Organiser: ${status.EventOrganiser}`}
                    </Typography>
                    <Divider sx={{ width: "90%", borderColor: "grey.300", height: "2px" }} />
                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ fontWeight: 500 }}
                    >
                        {`Availing External scholarship?: ${status.ScholarshipAppliedtoOtherAgency}`}
                    </Typography>
                   
                    <Chip
                        size="small"
                        label={`Event Date: ${status.EventDate}`}
                        color="info"
                        sx={{
                            fontWeight: 600,
                            letterSpacing: 0.3,
                            mt: 0.5,
                            boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                        }}
                    />
                </Box>




                {/* Status Columns */}
                <Box sx={{ width: "auto", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 2 }}>
                    {[
                        { label: "Level 0 Action", color: "secondary", inputString: status.RecommendationAction ?? "" },
                        { label: "Expert Recommendation", color: "secondary", inputString: status.ExpertStatus ?? "" },
                        { label: "Recommendation by HOW", color: "secondary", inputString: status.FinalStatus ?? "" },
                        { label: "Verification By Admissions", color: "secondary", inputString: status.AdmnVerificationAction ?? "" },
                        { label: "Audit Action", color: "secondary", inputString: status.ExtAuditVerificationAction ?? "" },
                        { label: "Approval Action", color: "secondary", inputString: status.HigherAuthorityAction ?? "" }
                    ].map((item, i) => (
                        <Box
                            key={i}
                            sx={{
                                p: 1.5,
                                width: { xs: "100%", md: 200 },
                                // minHeight: 170,
                                height: "auto",
                                bgcolor: `${item.color}.light`,
                                borderRadius: 1,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "flex-start",
                                boxShadow: "0 3px 6px rgba(0,0,0,0.08)"
                            }}
                        >
                            <Chip
                                label={item.label}
                                size="small"
                                sx={{
                                    alignSelf: "center",
                                    borderRadius: 1,
                                    fontWeight: 600,
                                    letterSpacing: 0.2,
                                    bgcolor: "background.paper",
                                    color: "primary.main",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                                }}
                            />

                            <List sx={{ listStyleType: "disc", pl: 3, }}>
                                {item.inputString?.split(",").map((v, i) => (
                                    <ListItem key={i} sx={{ display: "list-item" }} disablePadding>
                                        <ListItemText
                                            primary={v.trim()} // trim extra spaces
                                            primaryTypographyProps={{
                                                sx: {
                                                    textAlign: "left",
                                                    width: "100%",
                                                    px: 0,
                                                    fontSize: "0.775rem", // ~14px

                                                    fontWeight: 500,
                                                    // lineHeight: 1.2,
                                                    wordBreak: "revert-layer"
                                                },
                                            }}
                                        />
                                    </ListItem>
                                ))}
                            </List>



                        </Box>
                    ))}

                </Box>
            </Box>
            <Box sx={{
                p: 1.5,
                px: 2,
                width: "100%",
                minHeight: 100,
                bgcolor: `primary.light`,
                borderRadius: 1,
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "flex-start",
                justifyContent: "flex-start",
                boxShadow: "0 3px 6px rgba(0,0,0,0.08)"
            }}>
                <Chip size="small" label="Processing Status" color="primary" sx={{

                    borderRadius: 1,
                    fontWeight: 600,
                    letterSpacing: 0.2,
                    bgcolor: "background.paper",
                    color: "primary.main",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                }} />
                <Typography fontWeight="bold" sx={{ wordSpacing: 2 }}>{status.ProcessedStatus ?? ""}</Typography>
            </Box>
        </Box>

    )

}

export default StatusPlate