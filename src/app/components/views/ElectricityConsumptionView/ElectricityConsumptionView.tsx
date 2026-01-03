import React, { useState, useEffect } from 'react';
import {
    Typography,
    Paper,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Card,
    CardContent,
    CardHeader,
    Alert,
    useTheme,
    useMediaQuery
} from '@mui/material';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useSession } from 'next-auth/react';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { GetStudentHostelInfoAction } from '@/app/actions/Hostel/ElectricityConsumptionViewAction/GetStudentHostelInfoAction';
import { GetStudentHostelReadingAction } from '@/app/actions/Hostel/ElectricityConsumptionViewAction/GetStudentHostelReadingAction';
import { GetStudentHostelConsumptionAction } from '@/app/actions/Hostel/ElectricityConsumptionViewAction/GetStudentHostelConsumptionAction';
import { GetCheckOpenAction } from '@/app/actions/Hostel/ElectricityConsumptionViewAction/GetCheckOpenAction';


const theme = createTheme({
    palette: {
        primary: {
            main: '#3f51b5',
        },
        secondary: {
            main: '#f50057',
        },
    },
    typography: {
        h4: {
            fontWeight: 400,
        },
        h5: {
            fontWeight: 400,
        },
        h6: {
            fontWeight: 400,
        },
    },
});

const HostelElectricityUnitDetails = () => {
    const { data: session } = useSession();
    const [hostels, setHostels] = useState<any[]>([]);
    const [meters, setMeters] = useState<any[]>([]);
    const [consumptions, setConsumptions] = useState<any[]>([]);
    const [isOpen, setIsOpen] = useState<string | null>(null);


    const muiTheme = useTheme();
    const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));

    useEffect(() => {

        GetCheckOpen();

    }, [session?.user.token]);



    const GetCheckOpen = async () => {
        try {

            const payload = {
                routeKey: "hostel.GetCheckOpen",
                method: "Post",
                body: {

                },
                IsFormData: false,
                IsQueryString: false,
            };
            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");

            const splitValue = token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await GetCheckOpenAction(Data);
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setIsOpen(parsedData[0]?.isOpen ?? null);
                

                if (parsedData[0]?.isOpen === "1") {
                    GetStudentHostelInfo();
                    GetMeterReading();
                    GetStudentHostelConsumption();
                }



            }
        } catch (error) {
            console.error("Error fetching Student Info:", error);
        }
    };

    const GetStudentHostelConsumption = async () => {
        try {

            const payload = {
                routeKey: "hostel.GetStudentHostelConsumption",
                method: "Post",
                body: {

                },
                IsFormData: false,
                IsQueryString: false,
            };
            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");

            const splitValue = token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await GetStudentHostelConsumptionAction(Data);
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setConsumptions(parsedData);



            }
        } catch (error) {
            console.error("Error fetching Student Info:", error);
        }
    };



    const GetMeterReading = async () => {
        try {

            const payload = {
                routeKey: "hostel.GetStudentHostelReading",
                method: "Post",
                body: {

                },
                IsFormData: false,
                IsQueryString: false,
            };
            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");

            const splitValue = token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await GetStudentHostelReadingAction(Data);
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setMeters(parsedData);



            }
        } catch (error) {
            console.error("Error fetching Student Info:", error);
        }
    };




    const GetStudentHostelInfo = async () => {
        try {

            const payload = {
                routeKey: "hostel.GetStudentHostelInfo",
                method: "Post",
                body: {

                },
                IsFormData: false,
                IsQueryString: false,
            };
            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");

            const splitValue = token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await GetStudentHostelInfoAction(Data);
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setHostels(parsedData);

            }
        } catch (error) {
            console.error("Error fetching Student Info:", error);
        }
    };
return (
  <div>
    {isOpen === "1" ? (
     
        <ThemeProvider theme={theme}>
           
                <Grid container spacing={3}>
                    {/* Hostel Information */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card elevation={3}>
                            <CardHeader title="Hostel Information" sx={{ bgcolor: 'primary.main', color: 'white' }} />
                            <CardContent>
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size={isMobile ? "small" : "medium"}>
                                        <TableHead>
                                            <TableRow sx={{ bgcolor: 'grey.100' }}>
                                                <TableCell>S.No.</TableCell>
                                                <TableCell> Name</TableCell>
                                                <TableCell>Hostel Name</TableCell>
                                                <TableCell>Rooms</TableCell>
                                                <TableCell>Seaters</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {hostels.map((hostel, index) => (
                                                <TableRow key={hostel.vid}>
                                                    <TableCell>{index + 1}</TableCell>
                                                    <TableCell>{hostel.name}</TableCell>
                                                    <TableCell>{hostel.hostel}</TableCell>
                                                    <TableCell>{hostel.roomNumber}</TableCell>
                                                    <TableCell>{hostel.seater}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Meter Initial Reading */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card elevation={3}>
                            <CardHeader title="Meter Initial Reading" sx={{ bgcolor: 'primary.main', color: 'white' }} />
                            <CardContent>
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size={isMobile ? "small" : "medium"}>
                                        <TableHead>
                                            <TableRow sx={{ bgcolor: 'grey.100' }}>
                                                <TableCell>S.No.</TableCell>
                                                <TableCell>Light Reading</TableCell>
                                                <TableCell>Power Reading</TableCell>
                                                <TableCell>Reading Date</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {meters.map((meter, index) => (
                                                <TableRow key={meter.id}>
                                                    <TableCell>{index + 1}</TableCell>
                                                    <TableCell>{meter.lightReading}</TableCell>
                                                    <TableCell>{meter.powerReading}</TableCell>
                                                    <TableCell>{meter.readingDate}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Unit Consumption */}
                    <Grid size={{ xs: 12 }}>
                        <Card elevation={3}>
                            <CardHeader title="Unit Consumption" sx={{ bgcolor: 'primary.main', color: 'white' }} />
                            <CardContent>
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size={isMobile ? "small" : "medium"}>
                                        <TableHead>
                                            <TableRow sx={{ bgcolor: 'grey.100' }}>
                                                <TableCell>S.No.</TableCell>
                                                <TableCell>Total</TableCell>
                                                <TableCell>Units Consumed</TableCell>
                                                <TableCell>Entitle Free Unit</TableCell>
                                                <TableCell>Balance Free Unit</TableCell>
                                                <TableCell>Final Amount (₹)</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {consumptions.map((consumption, index) => (
                                                <TableRow key={consumption.id}>
                                                    <TableCell>{index + 1}</TableCell>
                                                    <TableCell>{consumption.id}</TableCell>
                                                    <TableCell>{consumption.consumptionUnit}</TableCell>
                                                    <TableCell>{consumption.entitleFreeUnit}</TableCell>
                                                    <TableCell>{consumption.balanceFreeUnit}</TableCell>

                                                    <TableCell>{consumption.finalAmount}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Important Notice */}
                    <Grid size={{ xs: 12 }}>
                        <Alert severity="warning" variant="outlined">
                            <Typography variant="body1" component="div" sx={{ fontWeight: 'bold' }}>
                                Use electricity judiciously if you do not wish to pay charges for extra electricity consumption (over the free units). Do not forget to switch off all the electrical appliances before locking the room.
                            </Typography>
                        </Alert>
                    </Grid>
                </Grid>

        </ThemeProvider>

    ) : isOpen === "0" ? (
      // ❌ Show closed message

                <Card
                    sx={{
                    
                        margin: "2rem auto",
                        border: "1px solid #b71c1c",
                        backgroundColor: "#ffebee",
                        boxShadow: 3,
                    }}
                >
                    <CardContent>
                        <Typography
                            variant="h6"
                            component="div"
                            gutterBottom
                            sx={{ color: "#b71c1c", fontWeight: "bold", textAlign: "center" }}
                        >
                            ⚠️ Notice
                        </Typography>
                        <Typography variant="body1" sx={{ textAlign: "center" }}>
                            This interface is <strong>currently closed</strong>.
                           
                        </Typography>
                    </CardContent>
                </Card>
    ) : (
      // ⏳ Loading state
      <p>Checking status...</p>
    )}
  </div>
);

};

export default HostelElectricityUnitDetails;