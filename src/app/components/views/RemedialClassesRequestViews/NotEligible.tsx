"use client";

import { Box, Card, CardContent, Typography } from "@mui/material";

const NotElegible = ({ title }: { title: string }) => {
    return (
        <Card variant="outlined" elevation={9}>
            <CardContent>
                <Typography
                    variant="h4"
                    textAlign={"center"}
                    fontWeight={"semibold"}
                    letterSpacing={1}
                >
                    You are not Eligible for {title}
                </Typography>{" "}
            </CardContent>
        </Card>
    );
};

export default NotElegible;
