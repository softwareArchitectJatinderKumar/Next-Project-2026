import React, { createContext, useState, ReactNode, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { UniversityData, StudentProfile, StudentStatus, getCopDetails } from "./interfaces";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { CheckEligibilty, getCopDetail, GetProgramsList, GetStudentDetails } from "@/app/actions/changeOfProgramAction/ChangeOfProgramAction";
import Loader from "./Loader";
import { Card, Grid, Typography } from "@mui/material";
import ChangeofProgrammSecondPage from "./ChangeofProgrammSecondPage";
import DateDisplay from "./DateDisplay";


interface FirstPageContextType {
    GetProgramsListData: UniversityData[] | null;
    GetStudentDetailsData: StudentProfile[] | null;
    CheckEligibiltyData: StudentStatus[] | null;
    GetCopDetail: getCopDetails[] | null
    loading: boolean;
    error: string | null;
}

export const FirstPageDataContext = createContext<FirstPageContextType | null>(null);

interface ProviderProps {
    children: ReactNode;
}


const ChangeOfProgrammProvider: React.FC<ProviderProps> = ({ children }) => {
    const { data: session } = useSession();
    const isDataFetched = useRef(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [GetProgramsListData, setGetProgramsListData] = useState<UniversityData[] | null>(null);
    const [GetStudentDetailsData, setGetStudentDetailsData] = useState<StudentProfile[] | null>(null);
    const [CheckEligibiltyData, setCheckEligibiltyData] = useState<StudentStatus[] | null>(null);
    const [GetCopDetail, setGetCopDetail] = useState<getCopDetails[] | null>(null);
    const [indian, setIndian] = useState('')

    useEffect(() => {
        if (isDataFetched.current) return;

        const fetchData = async () => {
            try {
                setLoading(true);

                if (!session?.user?.token) throw new Error("Session or token missing");
                const splitValue = session.user.token.split("NEXT2121ANG");

                const [response, response2, response3, response4] = await Promise.allSettled([
                    GetProgramsList(),
                    GetStudentDetails(),
                    CheckEligibilty(),
                    getCopDetail()
                ]);

                if (response.status === "fulfilled" && response.value?.status === "success") {
                    const decrypted = decryptDataforResponse(response.value.ApiData, splitValue[1]);
                    setGetProgramsListData(JSON.parse(decrypted));
                } else setGetProgramsListData([]);

                if (response2.status === "fulfilled" && response2.value?.status === "success") {
                    const decrypted = decryptDataforResponse(response2.value.ApiData, splitValue[1]);
                    const parsed = JSON.parse(decrypted)
                    setGetStudentDetailsData(JSON.parse(decrypted));
                    setIndian(parsed?.[0]?.countryName)
                } else setGetStudentDetailsData([]);

                if (response3.status === "fulfilled" && response3.value?.status === "success") {
                    const decrypted = decryptDataforResponse(response3.value.ApiData, splitValue[1]);
                    setCheckEligibiltyData(JSON.parse(decrypted));
                } else setCheckEligibiltyData([]);

                if (response4.status === "fulfilled" && response4.value?.status === "success") {
                    const decrypted = decryptDataforResponse(response4.value.ApiData, splitValue[1]);
                    setGetCopDetail(JSON.parse(decrypted));
                } else setGetCopDetail([]);

                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error occurred");
            } finally {
                setLoading(false);
                isDataFetched.current = true;
            }
        };

        fetchData();
    }, [session?.user]);

    // update
    const alreadyApplied: string = String(CheckEligibiltyData?.[0]?.alreadyApplied ?? "");
    const isSuccess = String(GetCopDetail?.[0]?.isSuccess ?? "").toLowerCase();
    const alreadyAppliedSecondPage = alreadyApplied === "1" && isSuccess === "true";
    const isSuccessFinalFee = GetCopDetail?.[0]?.isSuccessFinalFee ?? null;
    const startDate = GetStudentDetailsData?.[0]?.startDate ?? null;
    const endDate = GetStudentDetailsData?.[0]?.endDate ?? null;

    return (
        <>
            {loading ? <Loader /> :
                (<>
                    <Card>
                        <Grid container justifyContent="center" sx={{ mb: 3 }}>
                            <Typography textAlign='center' variant="h4" fontWeight="bold" color="primary">
                                Program Transfer Application Form
                            </Typography>
                        </Grid>
                        <DateDisplay startDate={startDate} endDate={endDate} />
                    </Card>
                    {!alreadyAppliedSecondPage ?
                        <FirstPageDataContext.Provider value={{ GetProgramsListData, GetStudentDetailsData, CheckEligibiltyData, loading, error, GetCopDetail }}>
                            {children}
                        </FirstPageDataContext.Provider>
                        : <ChangeofProgrammSecondPage indian={indian} GetStudentDetailsData={GetStudentDetailsData} isSuccessFinalFee={isSuccessFinalFee} />
                    }
                </>)


            }
        </>
    );
};

export default ChangeOfProgrammProvider;
