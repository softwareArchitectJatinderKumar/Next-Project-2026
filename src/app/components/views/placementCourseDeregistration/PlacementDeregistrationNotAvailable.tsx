"use client";

import {
    Container,
    Typography,
    Card,
    CardContent,
    CardHeader,
    Divider,
} from "@mui/material";
import { useSession } from "next-auth/react";

function PlacementDeregistrationNotAvailable({ reason }: { reason: string }) {
    const { data: session } = useSession();

    return (
        <Card sx={{ padding: 0 }} elevation={9} variant={"outlined"}>
            <CardHeader title="Placement De-registration Request" />
            <Divider />
            <CardContent>
                <Container sx={{ display: "flex", placeContent: "center" }}>
                    <Typography
                        textAlign="justify"
                        variant="h6"
                        color="textSecondary"
                        fontWeight="normal"
                    >
                        {reason}
                    </Typography>
                </Container>
            </CardContent>
        </Card>
    );
}
export default PlacementDeregistrationNotAvailable;
