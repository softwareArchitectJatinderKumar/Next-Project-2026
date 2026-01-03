"use client"

import theme from "@/utils/theme";
import { Description, VerifiedUser, AttachMoney, Assignment, FilePresent, School as SchoolIcon, Payment, Article } from "@mui/icons-material";
import { Box, Card, Typography, Button, CardContent, lighten, useTheme } from "@mui/material";
import { grey } from "@mui/material/colors";
import router from "next/router";
import DownloadFile from "./DownloadFile";
import Table1 from "./statement";
import TopCards from "./TopCards";
import { usePathname, useRouter } from "next/navigation";



const FeeDashBoard=()=>{


    const theme = useTheme();
      const router = useRouter();
      const pathName=usePathname();

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, md: 5 } }}>
        
        
        
        <Box sx={{ width: '100%', display: 'grid', rowGap: 2, columnGap: '3%', flexDirection: { xs: 'row-reverse', md: 'column' }, gridTemplateRows: { xs: '.3fr 1fr', sm: ".8fr 1fr", md: '1fr' }, gridTemplateColumns: { xs: '1fr', md: '52% 45%' } }}>
          {/* <Card sx={{ p: 1.5, px: 3, height: '100%',  bgcolor: indigo[400], cursor: 'pointer' }}> */}
          <Card sx={{ order: { xs: 1, md: 0 }, p: 3, px: 3, height: '100%', bgcolor: theme.palette.grey.A700, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Payment fontSize="large" htmlColor={grey[300]} />
              <Typography variant="h2" sx={{ color: grey[50] }}>
                {'1,20,000/-'}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', mt: 2, justifyContent: 'space-between' }}>
              <Typography variant="h5" sx={{ wordSpacing: 5, letterSpacing: 2, color: grey[300] }}>
                pay fee online
              </Typography>
              <Button sx={{ bgcolor: theme.palette.primary.main, '&:hover': { bgcolor: grey[500] }, color: 'white' }}>pay now</Button>
            </Box>


          </Card>
          <TopCards />
        </Box>



        <Box sx={{ columnGap: '3%', rowGap: '3%', height: 'auto', width: '100%', display: 'grid', flexDirection: { xs: 'column', md: 'row' }, gridTemplateRows: { xs: '1.2fr 1fr', md: '1fr' }, gridTemplateColumns: { xs: '1fr', md: '60% 37%' } }}>
          
          <Table1 />
          
          <Box sx={{ width: '100%', height: "100%", display: 'grid', rowGap: 3, gridTemplateRows: '1fr 1fr' }}>
            
            <Card
              sx={{
                padding: 0,
                // backgroundColor: "lightblue",
                backgroundColor: (theme.palette.primary.main),
                p: 1.5
              }}
            >
              <CardContent sx={{ p: 1.5, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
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
              </CardContent>
            </Card>

            <Box sx={{ display: 'grid', columnGap: 3, gridTemplateColumns: '1fr 1fr' }}>
              
              <Card sx={{ width: '100%', p: 1.5, backgroundColor: theme.palette.primary.main }}>
                <CardContent sx={{ p: 1.5, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Typography variant="h6" sx={{ color: theme.palette.primary.contrastText, letterSpacing: 1, wordSpacing: 1 }}>Demand Letter For Loan Installment</Typography>
                  <Box sx={{ mt: 2 }}>
                    <Description
                      sx={{
                        color: theme.palette.primary.light,

                        float: 'right'
                      }} />

                    <Button sx={{ bgcolor: theme.palette.primary.light, '&:hover': { bgcolor: grey[700] }, }}>Explore</Button>
                  </Box>
                </CardContent>
              </Card>

              <Card sx={{ p: 1.5, backgroundColor: theme.palette.primary.main }}>
                <CardContent sx={{ p: 1.5 }}>
                  <Typography variant="h6" sx={{ color: theme.palette.primary.contrastText, letterSpacing: 1, wordSpacing: 1 }}>Confirmation of Fee Deposited</Typography>
                  <Box sx={{ mt: 2 }}>
                    <VerifiedUser
                      sx={{
                        color: theme.palette.primary.light,

                        float: 'right'
                      }} />

                    <Button onClick={() => router.push(`${pathName.split('/').slice(0, -1).join('/')}/feedepositconfirmation`)} sx={{ bgcolor: theme.palette.primary.light, '&:hover': { bgcolor: grey[700] }, }}>Explore</Button>
                  </Box>
                </CardContent>
              </Card>

            </Box>
             
          </Box>
        
        </Box> 



        <Box sx={{ display: 'grid', rowGap: 2, columnGap: 4, gridTemplateRows: { xs: '1fr 1fr', md: '1fr' }, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, height: { xs: 'auto', md: 360 } }}>
          <Card sx={{ height: '100%', p: 1.5, backgroundColor: lighten(theme.palette.primary.main, .7) }}>
            <CardContent sx={{ height: '100%', p: 1.5, display: 'grid', gridTemplateRows: '20% 80%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6">
                  Apply section
                </Typography>
                <Article />
              </Box>
              <Box sx={{ display: 'flex', width: '100%', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-around', gap: '2vh', alignItems: "center" }}>
                <Card sx={{ height: '100%', p: 1.5, backgroundColor: lighten(theme.palette.primary.main, .2) }}>
                  <CardContent sx={{ height: '100%', p: { xs: 0.5, sm: 1.5 }, display: 'flex', flexDirection: { sm: 'column' }, justifyContent: 'space-between' }}>
                    <AttachMoney
                      sx={{
                        color: theme.palette.primary.light,


                      }} />
                    <Typography variant="h6" sx={{ lineHeight: 1.5, color: theme.palette.primary.contrastText, letterSpacing: 1, wordSpacing: 1 }}>Apply Reimbursement</Typography>
                    <Box sx={{ mt: 2 }}>


                      <Button sx={{ bgcolor: theme.palette.primary.light, '&:hover': { bgcolor: grey[700] }, }}>Explore</Button>
                    </Box>
                  </CardContent>
                </Card>
                <Card sx={{ height: '100%', p: 1.5, backgroundColor: lighten(theme.palette.primary.main, .2) }}>
                  <CardContent sx={{ height: '100%', p: { xs: 0.5, sm: 1.5 }, display: 'flex', flexDirection: { sm: 'column' }, justifyContent: 'space-between' }}>
                    <Assignment
                      sx={{
                        color: theme.palette.primary.light,


                      }} />
                    <Typography variant="h6" sx={{ lineHeight: 1.5, color: theme.palette.primary.contrastText, letterSpacing: 1, wordSpacing: 1 }}>Download/ Upload Annexure II OR Sanction Letter</Typography>
                    <Box sx={{ mt: 2 }}>

                      <Button sx={{ bgcolor: theme.palette.primary.light, '&:hover': { bgcolor: grey[700] }, }}>Explore</Button>
                    </Box>
                  </CardContent>
                </Card>
                <Card sx={{ height: '100%', p: 1.5, backgroundColor: lighten(theme.palette.primary.main, .2) }}>
                  <CardContent sx={{ height: '100%', p: { xs: 0.5, sm: 1.5 }, display: 'flex', flexDirection: { sm: 'column' }, justifyContent: 'space-between' }}>
                    <FilePresent
                      sx={{
                        color: theme.palette.primary.light,

                      }} />
                    <Typography variant="h6" sx={{ lineHeight: 1.5, color: theme.palette.primary.contrastText, letterSpacing: 1, wordSpacing: 1 }}>Apply & Download Loan Letter/ Fee Structure/ Bonafide</Typography>
                    <Box sx={{ mt: 2 }}>

                      <Button sx={{ bgcolor: theme.palette.primary.light, '&:hover': { bgcolor: grey[700] }, }}>Explore</Button>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </CardContent>
          </Card>
          <DownloadFile />
        </Box>



      </Box>
    )
}

export default FeeDashBoard;