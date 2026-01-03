"use client";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { useTheme } from "@mui/material";

export default function Loading() {
    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                height: "100vh",
            }}
        >
            <CircularProgress />
        </Box>
    );
}


export const AppLoader: React.FC<{
    height?: string;
    dotSize?: number;
    color?: string;
    speed?: number;
}> = ({
    height = "70vh",
    dotSize = 14,
    color,
    speed = 1.4,
}) => {
        const theme = useTheme();

        return (
            <Box
                sx={{
                    height,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                }}
            >
                {[0, 1, 2].map((i) => (
                    <Box
                        key={i}
                        sx={{
                            width: dotSize,
                            height: dotSize,
                            borderRadius: "50%",
                            bgcolor: color || theme.palette.primary.main,
                            animation: `pulse ${speed}s ease-in-out infinite`,
                            animationDelay: `${i * 0.2}s`,
                            "@keyframes pulse": {
                                "0%, 80%, 100%": { transform: "scale(0)" },
                                "40%": { transform: "scale(1)" },
                            },
                        }}
                    />
                ))}
            </Box>
        );
    };