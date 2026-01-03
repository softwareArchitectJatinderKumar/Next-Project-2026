import {
    Stack,
    Skeleton,
    Card,
    CardContent,
    CardHeader,
    Divider,
} from "@mui/material";

const LoadingSkeleton = () => {
    return (
        <Card sx={{ padding: 0 }} elevation={9} variant={"outlined"}>
            <CardHeader
                title={
                    <Stack direction={"row"}>
                        <Skeleton
                            variant="text"
                            width={300}
                            height={40}
                        ></Skeleton>
                        <Skeleton
                            variant="circular"
                            width={40}
                            height={40}
                            sx={{ marginLeft: "auto" }}
                        ></Skeleton>
                    </Stack>
                }
            ></CardHeader>
            <Divider />
            <CardContent>
                <Stack gap={2}>
                    <Stack>
                        <Skeleton
                            variant="text"
                            width={"100%"}
                            height={40}
                        ></Skeleton>
                        <Skeleton
                            variant="text"
                            width={"100%"}
                            height={40}
                        ></Skeleton>
                        <Skeleton
                            variant="text"
                            width={"40%"}
                            height={40}
                        ></Skeleton>
                    </Stack>
                    <Skeleton
                        variant="rounded"
                        width={"100%"}
                        height={80}
                    ></Skeleton>
                    <Stack
                        sx={{ display: "flex", placeContent: "center" }}
                        gap={4}
                        direction={"row"}
                    >
                        <Skeleton
                            variant="rounded"
                            width={"49%"}
                            height={40}
                        ></Skeleton>
                        <Skeleton
                            variant="rounded"
                            width={"49%"}
                            height={40}
                        ></Skeleton>
                    </Stack>
                    <div
                        style={{
                            display: "flex",
                            placeContent: "center",
                            marginTop: 2,
                        }}
                    >
                        <Skeleton
                            variant="rectangular"
                            width={120}
                            height={40}
                            sx={{ borderRadius: "8px" }}
                        ></Skeleton>
                    </div>
                </Stack>
            </CardContent>
        </Card>
    );
};
export default LoadingSkeleton;
