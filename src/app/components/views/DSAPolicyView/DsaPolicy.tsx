"use client"
import { Box, Chip, FormControlLabel, Radio, RadioGroup, useTheme } from '@mui/material'
import { grey } from '@mui/material/colors';
import React, { useEffect, useState } from 'react'
import PolicySearch from './PolicySearch';
import { GetfrmDSAStudentPolicy } from '@/app/actions/dsaPolicyViewActions/DSAStudentPolicyViewActions';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import Breadcrumb from '@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';

interface DsaPolicyProps {
    id: null | number,
    panelName: null | string,
    fileID: null | number
    fileName: null | string
}


const BCrumb = [
    {
        to: "/dashboard",
        title: "Home",
    },

    {
        title: "DSA Policy View",
    },
];

function DsaPolicy() {
    const theme = useTheme().palette.background.paper;
    const { data: session } = useSession();
    const policy = ["panelView", "fileView"];
    const [policyType, setPolicyType] = useState(policy[0]);
    const [policyList, setPolicyList] = useState<{
        panelView: DsaPolicyProps[],
        fileView: DsaPolicyProps[]
    }>({
        panelView: [],
        fileView: []
    });
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPolicyType(event.target.value);
    };
    useEffect(() => {
        const fetchData = async () => {

            let payload = {
                "routeKey": "academic.DSAPolicyCategoryList",
                "method": "Post",
                "body":
                    { Type: "PanelView" },

                "IsFormData": false
            }
            if (!session?.user?.token) {
                throw new Error("Token is undefined");
            }
            let splitValue = session.user.token.split("NEXT2121ANG");
            //  const credentialsJson = JSON.stringify(formfields);
            const credentialsJson = JSON.stringify(payload);

            // Encrypt the data
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const policyData = await GetfrmDSAStudentPolicy(Data, '');
            if (policyData.status === "success") {

                const decryptedData = decryptDataforResponse(
                    policyData.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                payload = {
                    "routeKey": "academic.DSAPolicyCategoryList",
                    "method": "Post",
                    "body":
                        { Type: "FileView" },

                    "IsFormData": false
                }
                if (!session?.user?.token) {
                    throw new Error("Token is undefined");
                }
                let splitValue1 = session.user.token.split("NEXT2121ANG");
                //  const credentialsJson = JSON.stringify(formfields);
                const credentialsJson1 = JSON.stringify(payload);

                // Encrypt the data
                const { Data: Data1 } = encryptData(credentialsJson1, splitValue[1]);
                // const policyData = await GetfrmDSAStudentPolicy("GetDSAPolicyCategoryList", "PanelView");
                //  const fileData = await GetfrmDSAStudentPolicy("GetDSAPolicyCategoryList", "FileView");
                const fileData = await GetfrmDSAStudentPolicy(Data1, '');
                if (fileData.status === "success") {

                    const decryptedData = decryptDataforResponse(
                        fileData.ApiData,
                        splitValue[1]
                    );
                    const parsedDataa = JSON.parse(decryptedData);
                    setPolicyList({
                        panelView: parsedData,
                        fileView: parsedDataa
                    });
                }
            }
        }
        if (session?.user.token) {
            fetchData();
        }

    }, [session?.user.token])
    return (
        <>
            <Breadcrumb title="DSA Policy View" items={BCrumb} />

            <Box sx={{
                p: 2,
                display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center', width: '100%', borderRadius: 2, bgcolor: theme, borderColor: grey[500], pr: '.7em'
            }}>
                <RadioGroup row
                    value={policyType}
                    onChange={(e) => handleChange(e)}
                    sx={{
                        width: '100%',
                        padding: 1,
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: 1.5,
                    }}
                >
                    
                    {policy.map((type, i) => (
                        <FormControlLabel
                            key={i}
                            value={type}
                            control={
                                <Radio />
                            }
                            label={
                                <Chip
                                    label={type == "panelView" ? "Department" : "Policy"}
                                    color={policyType == type ? 'primary' : 'default'}
                                    size="medium"
                                    sx={{
                                        fontWeight: 600,
                                        letterSpacing: '.05em',
                                        px: 1,
                                        borderRadius: .7,
                                        '&:hover': {
                                            backgroundColor: policyType != type ? grey[400] : undefined
                                        }
                                    }}
                                />
                            }
                            sx={{
                                m: 0,
                                p: 0,
                            }}
                        />
                    ))}
                </RadioGroup>
                <PolicySearch
                    key={policyType}
                    searchData={policyType === "panelView" ? policyList.panelView : policyList.fileView}
                    policyType={policyType}
                />
            </Box>
        </>
    )
}

export default DsaPolicy