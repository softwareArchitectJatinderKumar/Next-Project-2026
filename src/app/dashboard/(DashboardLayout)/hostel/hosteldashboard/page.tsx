"use client";

import PageContainer from "@/app/components/container/PageContainer";
import Header from "../../layout/vertical/header/Header";
import { Box, Grid, styled } from "@mui/material";
import HostelDetails from "@/app/components/views/HostelViews/HostelDashboard/HostelDetails";
import HostelGuidelines from "@/app/components/views/HostelViews/HostelDashboard/HostelGuidelines";
import HostelLeaveDetails from "@/app/components/views/HostelViews/HostelDashboard/HostelLeaveDetails";
import HostelElectricityDetail from "@/app/components/views/HostelViews/HostelDashboard/HostelElectricityDetail";
import { AppState } from "@/store/store";
import { useSelector } from "react-redux";
import HostelCloakRoom from "@/app/components/views/HostelViews/HostelDashboard/HostelCloakRoom";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";

const BCrumb = [
    { to: "/dashboard", title: "Home" },
    { title: "Hostel Dashboard" }
];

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


        <PageContainer title="Home Page" description="Hostel Dashboard">

            <Breadcrumb title="Hostel Dashboard" items={BCrumb} />

            <Box>
                <Grid container spacing={3}>
                    {/* first row */}
                    <Grid size={{ xs: 12, lg: 6 }}>
                        <HostelDetails />
                    </Grid>
                    <Grid size={{ xs: 12, lg: 4 }}>
                        <HostelLeaveDetails />
                    </Grid>
                    <Grid size={{ xs: 12, lg: 2 }}>
                        <HostelGuidelines />
                    </Grid>


                    <Grid size={{ xs: 12, lg: 4 }} >
                        <HostelCloakRoom />
                    </Grid>
                    <Grid size={{ xs: 12, lg: 4 }} >
                        <HostelCloakRoom />
                    </Grid>
                    <Grid size={{ xs: 12, lg: 4 }}>
                        <HostelCloakRoom />
                    </Grid>


                    {/* first row */}
                    <Grid size={{ xs: 12, lg: 12 }} >
                        <HostelElectricityDetail />
                    </Grid>

                </Grid>
            </Box>
        </PageContainer>


    );
};

export default Page;
