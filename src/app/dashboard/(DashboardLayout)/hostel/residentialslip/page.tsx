"use client";

import PageContainer from "@/app/components/container/PageContainer";
import { Box, Grid, styled } from "@mui/material";
import { AppState } from "@/store/store";
import { useSelector } from "react-redux";
import ResidentialSlipMessage from "@/app/components/views/HostelViews/ResidentialSlip/ResidentialSlipMessage";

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

        <PageContainer title="Reporting Slip" description="Reporting Slip">

            <Box>
                <Grid container spacing={3}>
                    {/* first row */}

                    <Grid size={{ xs: 12, lg: 12 }} >
                        <ResidentialSlipMessage />
                    </Grid>

                    {/* <Grid item xs={12} lg={12}>
                        <AcademicDetails />
                    </Grid>
                    <Grid item xs={12} lg={12}>
                        <HostelDetails />
                    </Grid> */}

                </Grid>
            </Box>
        </PageContainer>


    );
};

export default Page;
