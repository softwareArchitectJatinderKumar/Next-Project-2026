"use client";

import { Edit } from "@mui/icons-material";
import {
    Card,
    CardContent,
    CardHeader,
    Divider,
    Typography,
} from "@mui/material";

const Notes = ({ instruction }: { instruction: string }) => {
    return (
        <Card sx={{ p: 0 }} elevation={9} variant={"outlined"}>
            <CardHeader
                sx={{ paddingX: 4 }}
                title={
                    <Typography variant="h5" letterSpacing={1}>
                        Notes
                    </Typography>
                }
            ></CardHeader>
            <Divider />
            <CardContent sx={{ paddingX: 4 }}>
                {/* {str} */}
                <div
                    dangerouslySetInnerHTML={{
                        __html: instruction,
                    }}
                />
            </CardContent>
        </Card>
    );
};

export default Notes;
