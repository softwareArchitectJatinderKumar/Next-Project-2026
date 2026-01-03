"use client";

import PageContainer from "@/app/components/container/PageContainer";
import { Box, Grid, styled } from "@mui/material";
import { AppState } from "@/store/store";
import { useSelector } from "react-redux";
import HostelLeaveSlip from "@/app/components/views/HostelViews/HostelLeaveSlip/HostelLeaveSlip";

const PageWrapper = styled("div")(() => ({
    display: "flex",
    flexGrow: 1,
    paddingBottom: "60px",
    flexDirection: "column",
    zIndex: 1,
    backgroundColor: "transparent",
}));

interface Props {
    children: React.ReactNode;
}


const Page = () => {
    const customizer = useSelector((state: AppState) => state.customizer);

    return (

        <PageContainer title="Hostel Leave Slip" description="Hostel Leave Slip">

            <Box>
                <Grid container spacing={3}>
                    {/* first row */}

                    <Grid size={{ xs: 12, lg: 12 }} >
                        <HostelLeaveSlip />
                    </Grid>

                </Grid>
            </Box>
        </PageContainer>


    );
};

export default Page;
