'use client'
import PageContainer from "@/app/components/container/PageContainer";
import Register from "@/app/components/views/StudentAccounts/campregistration/Register";
import Status from "@/app/components/views/StudentAccounts/campregistration/Status";
import { Box, Button } from "@mui/material";
import { useEffect, useState } from "react";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { useSession } from "next-auth/react";

const page = () => {

     
    const { data: session } = useSession();
    const [registerationNumber, setRegisterationNumber] = useState<number>(0);
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };

    const [selectedIndex, setSelectedIndex] = useState(0);
    
    useEffect(() => {
        setRegisterationNumber(profilee.profileData[0]?.registerationNumber);
    }, [profilee])


    const arr = [{ label: "Register", component: <Register registrationNumber={registerationNumber} /> }, { label: "Status", component: <Status registrationNumber={registerationNumber} /> }]


    return (
        <PageContainer title="Students Camp Registration" description="My Camp Registration">
            <Breadcrumb title="Student Camp Registration" items={[{title:"Home",to:"/dashboard"}]}/>
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
 
                {
                    arr.map((item, index) => <Button sx={{ letterSpacing: .5, borderRadius: .7, bgcolor: selectedIndex === index ? "grey.500" : "background.paper", color: selectedIndex === index ? "background.paper" : "text.primary" }} key={index} onClick={() => setSelectedIndex(index)}>{item.label}</Button>)
                }
            </Box>

            {arr[selectedIndex].component}
        </PageContainer>
    )
}
export default page;
