import ChildCard from "@/app/components/shared/ChildCard";
import Grid from "@mui/material/Grid";
import {
    Card,
    CardContent,
    
    Skeleton,
    Stack,
} from "@mui/material";

const RemedialClassSkeleton = () => {
    return (
        <Card sx={{ padding: 0 }} elevation={9} variant={"outlined"}>
            <CardContent>
                <Stack gap={2}>
                    <Stack direction="row" gap={2}>
                        <Skeleton
                            variant="rectangular"
                            width={"30%"}
                            height={40}
                            sx={{ borderRadius: 2 }}
                        />
                        <Skeleton
                            variant="rectangular"
                            width={"10%"}
                            height={40}
                            sx={{ borderRadius: 2, marginLeft: "auto" }}
                        />
                    </Stack>{" "}
                    <Skeleton
                        variant="rectangular"
                        width={"40%"}
                        height={40}
                        sx={{ borderRadius: 2 }}
                    />
                    <ChildCard>
                        <Stack>
                            <Skeleton
                                variant="rectangular"
                                width={"40%"}
                                height={40}
                                sx={{ borderRadius: 2 }}
                            />
                            <Grid container spacing={1} padding={2}>
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(
                                    (item, i) => {
                                        return (
                                            <Grid size={3} key={i}>
                                                <Skeleton
                                                    variant="rectangular"
                                                    width={"90%"}
                                                    height={40}
                                                    sx={{ borderRadius: 2 }}
                                                />
                                            </Grid>
                                        );
                                    }
                                )}
                            </Grid>
                        </Stack>
                    </ChildCard>
                    <Stack direction="row" gap={2}>
                        <Skeleton
                            variant="rectangular"
                            width={"40%"}
                            height={40}
                            sx={{ borderRadius: 2 }}
                        />{" "}
                        <Skeleton
                            variant="rectangular"
                            width={"10%"}
                            height={40}
                            sx={{ borderRadius: "8px", marginLeft: "auto" }}
                        />
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    );
};
export default RemedialClassSkeleton;
