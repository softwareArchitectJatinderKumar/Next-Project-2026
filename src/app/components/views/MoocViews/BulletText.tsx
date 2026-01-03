import { Box, Typography, useTheme } from "@mui/material";

const BulletText = ({ children }: any) => {
    const theme = useTheme();
    return (
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
            <Box
                sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    mt: "6px",
                    backgroundColor: theme.palette.primary.main,
                }}
            />
            <Typography sx={{ lineHeight: 1.8 }} variant="body2">
                {children}
            </Typography>
        </Box>
    );
};

export default BulletText
