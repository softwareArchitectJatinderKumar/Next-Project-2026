"use client"

import theme from "@/utils/theme";
import { Description, VerifiedUser, AttachMoney, Assignment, FilePresent, School as SchoolIcon, Payment, Article } from "@mui/icons-material";
import { Box, Card, Typography, Button, CardContent, lighten, useTheme, Divider, darken } from "@mui/material";
import { grey } from "@mui/material/colors";
import router from "next/router";
import DownloadFile from "./DownloadFile";
import Table1 from "./statement";
import TopCards from "./TopCards";
import { usePathname, useRouter } from "next/navigation";
import { IconBell } from "@tabler/icons-react";
import { GetStudentFeeBalance } from "@/app/actions/StudentAccounts/feedepositconfirmation/getStudentFeeBalance";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useState, useRef, useEffect } from "react";
import { useSession } from 'next-auth/react';
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import Loading from "@/app/loading";
import NextLink from "next/link";



const FeeDashBoard = () => {


  const [studentFeeBalance, setStudentFeeBalance] = useState<any>();
  const fetchCurrentBalanceRef = useRef(false);
  const { data: session } = useSession();
  const [registerationNumber, setRegisterationNumber] = useState<number>(0);
  const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setRegisterationNumber(profilee.profileData[0]?.registerationNumber);
  }, [profilee])

  const fetchCurrentBalance = async () => {

    if (fetchCurrentBalanceRef.current) return;
    // console.log("fetching current balance");

    setLoading(true)
    const formData = {
      VId: registerationNumber,
      InputData: {
        BalanceType: "C",
        IncludeCompoundingFee: "True"
      }
    }

    try {
    
      if (!session?.user?.token) throw new Error("Session token is missing");

      const response = await GetStudentFeeBalance(formData);
      let splitValue = String(session.user.token)?.split("NEXT2121ANG");
      if (!splitValue[1]) throw new Error("Invalid token format");
      const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptedData);

      if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
      console.log(parsedData);
      setStudentFeeBalance(parsedData?.length > 0 && parsedData[0].Message ? "" : parsedData[0]?.CurrentBalance);

    } catch (error) {
      console.log(error);
    }
    finally {
      fetchCurrentBalanceRef.current = true;
      setLoading(false);
    }
  }


  useEffect(() => {
    fetchCurrentBalance();
  }, [])

  const theme = useTheme();
  const router = useRouter();
  const pathName = usePathname();

   useEffect(() => {
    // preload the route JS bundle
    router.prefetch("/dashboard/StudentAccounts/feedepositconfirmation");
  }, [router]);
  return (
    <>
      {loading ?
        <Loading /> :
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, md: 5 } }}>



          <Box sx={{ width: '100%', display: 'grid', rowGap: 2, columnGap: '3%', flexDirection: { xs: 'row-reverse', md: 'column' }, gridTemplateRows: { xs: '.3fr 1fr', sm: ".8fr 1fr", md: '1fr' }, gridTemplateColumns: { xs: '1fr', md: '52% 45%' } }}>
            {/* <Card sx={{ p: 1.5, px: 3, height: '100%',  bgcolor: indigo[400], cursor: 'pointer' }}> */}
            <Card sx={{ order: { xs: 1, md: 0 }, p: 3, px: 3, height: '100%', bgcolor: theme.palette.grey.A700, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Payment fontSize="large" htmlColor={grey[300]} />
                <Typography variant="h2" sx={{ color: grey[50] }}>
                  {` ${studentFeeBalance ?? "-"}/-`}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', mt: 1, justifyContent: 'space-between',alignItems:"center" }}>
                <Box sx={{}}>
                  <Typography variant="h5" sx={{ wordSpacing: 5, letterSpacing: 2, color: grey[300],mb:.5 }}>
                    Pay Fee Online
                  </Typography>
                  <Typography variant="body2" sx={{color:grey[400], letterSpacing: .2,  }}>Click to pay the fee online through Debit Card/ Credit Card/ Net Banking/ UPI/ Paytm</Typography>

                </Box>
                <Button target="_blank" href="https://www.lpu.in/frmLoginAccounts.aspx?RID=abUT9+AlxWZXTDj9umql0Q==&DOB=zi4wKbHqwlQZ/aI9Hmdjgg==" sx={{ bgcolor: theme.palette.primary.main, '&:hover': { bgcolor: grey[500] }, color: 'white',height:"fit-content" }}>pay now</Button>
              </Box>


            </Card>
            <TopCards />
          </Box>



          <Box sx={{ columnGap: '3%', rowGap: '3%', height: 'fit-content', width: '100%', display: 'grid', flexDirection: { xs: 'column', md: 'row' }, gridTemplateRows: { xs: '1.2fr 1fr', md: '1fr' }, gridTemplateColumns: { xs: '1fr', md: '52% 45%' } }}>

            {/* <Table1 /> */}

            {/* <Box sx={{ display: 'grid', rowGap: 2, columnGap: 4, gridTemplateRows: { xs: '1fr 1fr', md: '1fr' }, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, height: { xs: 'auto', md: 360 } }}> */}
            <Box sx={{ pb: 1, backgroundColor: lighten(theme.palette.primary.main, .7), }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', height: "fit-content", p: 2 }}>
                <Typography variant="h6" color="black">
                  Apply Section
                </Typography>
                <Article htmlColor={darken(theme.palette.primary.contrastText, 0.8)} />
              </Box>
              <Box sx={{ display: 'flex', width: '100%', flexDirection: 'column', gap: 2, justifyContent: "space-around" }}>
                <Divider />
                <Box sx={{ display: 'flex', width: "auto", flexDirection: 'row', justifyContent: "space-between", bgcolor: theme.palette.primary.light, gap: 1, p: 1, mx: 2 }}>
                  <Typography variant="h6" sx={{ px: 1, lineHeight: 1.5, color: theme.palette.primary.main, wordSpacing: 1 }}>Demand Letter For Loan Installment</Typography>

                  <Button target="_blank" component={NextLink} size={"small"} href={`${pathName.split('/').slice(0, -1).join('/')}/feerelatedcertificate?Id=1`}  sx={{ bgcolor: theme.palette.primary.light, width: "fit-content" }}>Apply</Button>

                </Box>


                {/* <Divider /> */}
                <Box sx={{ display: 'flex', width: "auto", flexDirection: 'row', justifyContent: "space-between", bgcolor: theme.palette.primary.light, gap: 1, p: 1, mx: 2 }}>
                  <Typography variant="h6" sx={{ px: 1, lineHeight: 1.5, color: theme.palette.primary.main, wordSpacing: 1 }}>Tuition Fee Certificate</Typography>

                  <Button target="_blank" component={NextLink} size={"small"} href={`${pathName.split('/').slice(0, -1).join('/')}/feerelatedcertificate?Id=2`}  sx={{ bgcolor: theme.palette.primary.light, width: "fit-content" }}>Apply</Button>

                </Box>

                {/* <Divider /> */}
                <Box sx={{ display: 'flex', width: "auto", flexDirection: 'row', justifyContent: "space-between", bgcolor: theme.palette.primary.light, gap: 1, p: 1, mx: 2 }}>
                  <Typography variant="h6" sx={{ px: 1, lineHeight: 1.5, color: theme.palette.primary.main, wordSpacing: 1 }}>Apply Reimbursement</Typography>

                  <Button target="_blank" component={NextLink} size={"small"} href={`${pathName.split('/').slice(0, -1).join('/')}/feerelatedcertificate?Id=5`}  sx={{ bgcolor: theme.palette.primary.light, width: "fit-content" }}>Apply</Button>

                </Box>

              </Box>
            </Box>



            <Box sx={{ width: '100%', height: "fit-content", display: 'grid', rowGap: 3, gridTemplateRows: '1fr 1fr' }}>

              <Box sx={{ boxShadow: 4, height: "100%", width: '100%', p: 2, backgroundColor: theme.palette.primary.main }}>
                <Typography variant="h5" sx={{ color: theme.palette.primary.contrastText, lineHeight: 1.5, wordSpacing: 1, letterSpacing: 1 }}>Fee paid through Central/ State Govt. Scholarship Scheme</Typography>
                <Box sx={{ mt: 1.5 }}>
                  <SchoolIcon fontSize='large'
                    sx={{
                      color: theme.palette.primary.light,
                      float: 'right',

                    }}
                  />
                  <Button sx={{ bgcolor: theme.palette.primary.light, '&:hover': { bgcolor: grey[700] }, }}>Explore</Button>
                </Box>
              </Box>

              <Box sx={{ boxShadow: 4, height: "100%", display: 'grid', columnGap: 3, gridTemplateColumns: '1fr' }}>




                <Box sx={{ height: "100%", width: '100%', p: 2, backgroundColor: theme.palette.primary.main }}>
                  <Typography variant="h5" sx={{ color: theme.palette.primary.contrastText, letterSpacing: 1, wordSpacing: 1 }}>Confirmation of Fee Deposited</Typography>
                  <Box sx={{ mt: 4 }}>
                    <VerifiedUser
                      sx={{
                        color: theme.palette.primary.light,

                        float: 'right'
                      }} />
                    <Button target="_blank" component={NextLink} href={`${pathName.split('/').slice(0, -1).join('/')}/feedepositconfirmation`} sx={{ bgcolor: theme.palette.primary.light, '&:hover': { bgcolor: grey[700] }, }}>Explore</Button>
                  </Box>
                </Box>


              </Box>

            </Box>

          </Box>



          <Box sx={{ display: 'grid', rowGap: 2, columnGap: 4, gridTemplateRows: { xs: '1fr 1fr', md: '1fr' }, gridTemplateColumns: { xs: '100%', md: '3fr 1fr' }, height: { xs: 'auto', md: 100 } }}>
            <DownloadFile />
            <Box sx={{ p: 2, wdith: "100%", display: "flex", height: { xs: "fit-content", md: "100%" }, bgcolor: "primary.main", alignItems: "center", justifyContent: "space-around" }}>
              <Typography variant="h5" sx={{ color: "primary.light" }}>Fee Help Dask</Typography>
              <Box sx={{ borderRadius: 5, p: 2, bgcolor: "primary.light" }}>
                <IconBell />

              </Box>
            </Box>
          </Box>



        </Box>}
    </>
  )
}

export default FeeDashBoard;