import theme from "@/utils/theme";
import {
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    Typography,
    TableBody,
    Card,
    CardContent,
    CardHeader,
    Divider,
    useMediaQuery,
    Stack,
} from "@mui/material";

type TpcInfo = {
    tcpUid: string;
    tcpName: string;
    tcpRoomNumber: string;
};

function TpcInformation({ tpcInfo }: { tpcInfo: TpcInfo | undefined }) {
    const isSmallScreen = useMediaQuery(theme.breakpoints.between("xs", "sm"));

    return (
        <Card sx={{ padding: 0 }} elevation={9} variant={"outlined"}>
            <CardHeader title="TPC Information" />
            <Divider />
            <CardContent>
                <TableContainer
                    sx={{ display: isSmallScreen ? "none" : "block" }}
                >
                    <Table
                        aria-label="simple table"
                        sx={{
                            whiteSpace: "nowrap",
                        }}
                    >
                        <TableHead>
                            <TableRow>
                                <TableCell>
                                    <Typography variant="h6" align="center">
                                        TPC Uid
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="h6">
                                        TPC Name
                                    </Typography>
                                </TableCell>

                                <TableCell>
                                    <Typography variant="h6">
                                        TPC Room Number
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow key={tpcInfo?.tcpUid}>
                                <TableCell>
                                    <Typography
                                        color="textSecondary"
                                        variant="h6"
                                        fontWeight={400}
                                        align="center"
                                    >
                                        {tpcInfo?.tcpUid}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography
                                        color="textSecondary"
                                        variant="h6"
                                        fontWeight={400}
                                    >
                                        {tpcInfo?.tcpName}
                                    </Typography>
                                </TableCell>

                                <TableCell>
                                    <Typography
                                        color="textSecondary"
                                        variant="h6"
                                        fontWeight={400}
                                    >
                                        {tpcInfo?.tcpRoomNumber}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
                <Card
                    variant="outlined"
                    sx={{
                        padding: 0,
                        display: isSmallScreen ? "block" : "none",
                    }}
                >
                    <CardContent sx={{ padding: 2 }}>
                        <Stack gap={1}>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                }}
                            >
                                <Typography variant="body1">
                                    <b>TPC Uid :</b> {tpcInfo?.tcpUid}
                                </Typography>
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                }}
                            >
                                <Typography variant="body1">
                                    <b>TPC Name :</b> {tpcInfo?.tcpName}
                                </Typography>
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "start",
                                }}
                            >
                                <Typography
                                    variant="body1"
                                    sx={{
                                        textAlign: "justify",
                                    }}
                                >
                                    <b> TPC Room Number :</b>{" "}
                                    {tpcInfo?.tcpRoomNumber}
                                </Typography>
                            </div>
                        </Stack>
                    </CardContent>
                </Card>
            </CardContent>
        </Card>
    );
}

export default TpcInformation;
