import { Card, CardContent, Typography } from "@mui/material";

const ErrorPage = () => {
    return (
        <Card variant="outlined" elevation={9}>
            <CardContent>
                <Typography
                    variant="h4"
                    textAlign={"center"}
                    fontWeight={"semibold"}
                    letterSpacing={1}
                >
                    Oops!! Something went wrong. Please Referesh the page.
                </Typography>{" "}
            </CardContent>
        </Card>
    );
};

export default ErrorPage;
