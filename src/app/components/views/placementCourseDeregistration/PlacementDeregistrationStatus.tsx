"use client";
import {
    Container,
    Stepper,
    Step,
    StepLabel,
    Typography,
    Card,
    CardContent,
    CardHeader,
    Divider,
    StepIconProps,
    useMediaQuery,
    Box,
} from "@mui/material";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import theme from "@/utils/theme";

type DeregistrationStatus = {
    status: string;
    remarks: string;
};
interface CustomStepIconProps extends StepIconProps {
    status: string;
}
function PlacementDeregistrationStatus({
    status,
}: {
    status: DeregistrationStatus | undefined;
}) {
    const { data: session } = useSession();

    const [steps, setSteps] = useState([
        { label: "Request", status: "approved" },
    ]);
    const isSmallScreen = useMediaQuery(theme.breakpoints.between("xs", "sm"));

    useEffect(() => {
        if (status) {
            let approvalStatus =
                status.status === "Pending"
                    ? "pending"
                    : status.status === "Rejected"
                        ? "rejected"
                        : "approved";
            let approvalTag = "TPC Approval";
            setSteps((prev) => [
                ...steps,
                { label: approvalTag, status: approvalStatus },
            ]);
        }
    }, []);

    const CustomStepIcon = (props: StepIconProps & { status?: string }) => {
        const { status } = props;

        switch (status) {
            case "pending":
                return <HourglassEmptyIcon color="primary" />;
            case "approved":
                return <CheckCircleIcon color="success" />;
            case "rejected":
                return <CancelIcon color="error" />;
            default:
                return <HourglassEmptyIcon />;
        }
    };
    return (
        <Card sx={{ padding: 0 }} elevation={9} variant={"outlined"}>
            <CardHeader title="Placement De-registration Request" />
            <Divider />
            <CardContent>
                <Container>
                    {" "}
                    <Container
                        sx={{
                            width: "100%",
                            display: "flex",
                            placeContent: "center",
                            marginY: "20px",
                        }}
                    >
                        <Stepper
                            activeStep={0}
                            sx={{ width: isSmallScreen ? "100%" : "70%" }}
                        >
                            {steps.map((step, index) => (
                                <Step key={index}>
                                    <StepLabel
                                        slots={{ stepIcon: CustomStepIcon }}
                                        slotProps={{
                                            stepIcon: { status: step.status } as Partial<CustomStepIconProps>
                                        }}
                                        sx={{
                                            flexDirection: "column", // stack vertically
                                            alignItems: "center", // center align items
                                            textAlign: "center", // center the label text
                                        }}
                                    >
                                        <Typography variant="caption">
                                            {step.label}
                                        </Typography>
                                    </StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Container>
                    <center style={{ display: "flex", placeContent: "center" }}>
                        <Typography
                            textAlign="justify"
                            variant="h6"
                            color="textSecondary"
                            fontWeight="normal"
                        >
                            {status && status.remarks
                                ? "TPC Remarks : " + status.remarks
                                : "Dear Student, You Aleardy have raised request for de-registration from the Placement courses."}
                        </Typography>
                    </center>
                </Container>
            </CardContent>
        </Card>
    );
}
export default PlacementDeregistrationStatus;
