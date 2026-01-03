"use client"

import PageContainer from "@/app/components/container/PageContainer";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";
import { Box, Button, Divider, Tab, Tabs, Typography } from "@mui/material";
import { JSX, useEffect, useState } from "react";
import NewEntry from "@/app/components/views/StudentAccounts/feedepositconfirmation/NewEntry";
import Status from "@/app/components/views/StudentAccounts/feedepositconfirmation/Status";
import { ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import { Add, ShowChart } from "@mui/icons-material";

type NavBtnType = {
    label: string,
    component: JSX.Element,
    icons?:JSX.Element
}
export default function FeeDepositConfirmation() {

    const [registerationNumber, setRegisterationNumber] = useState<number>(0);
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };

    useEffect(() => {
        setRegisterationNumber(profilee.profileData[0]?.registerationNumber);
    }, [profilee])
    const [activeTab, setActiveTab] = useState<number>(0);
    const NavBtn: NavBtnType[] = [
        {
            label: "New Entry",
            component: <NewEntry registerationNumber={registerationNumber} />,
            icons:<Add/>
        },
        {
            label: "Status",
            component: <Status registerationNumber={registerationNumber} />,
            icons:<ShowChart />
        },
    ]


    const handleTabChange = (_: any, newValue: number) => {

        setActiveTab(newValue);
    }
    return (
        <PageContainer title="LPU :: UMS Confirmation of Fee Deposit" description="Confirmation of Fee Deposit" >
            <Breadcrumb title="Confirmation of Fee Deposit" items={[ { title: "Home", to: "/dashboard" }]} />
            <Box sx={{bgcolor:"background.paper" }}>
            

            <Tabs
                value={activeTab}
                onChange={handleTabChange}
                indicatorColor="primary"
                textColor="primary"
                variant="fullWidth"


            >
                {NavBtn.map((item, index) =>
                    <Tab
                    key={index}
                        icon={
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                {item.icons}
                                <Typography >{item.label}</Typography>
                            </Box>
                        }
                        value={index}
                    />
                )}
            </Tabs>
            <Divider sx={{ width: "100%" }} />

            {NavBtn[activeTab].component}
            </Box>

        </PageContainer>
    )
}