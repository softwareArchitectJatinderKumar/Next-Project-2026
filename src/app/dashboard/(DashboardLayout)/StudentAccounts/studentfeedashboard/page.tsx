"use client"

import PageContainer from "@/app/components/container/PageContainer";
import { Avatar, Box, Button, Card, CardContent, Grid, Stack, Typography, useTheme } from "@mui/material"
import { blue, green, grey, indigo, lightBlue, pink, purple } from "@mui/material/colors";
import PaymentIcon from '@mui/icons-material/Payment';
import Table1 from "@/app/components/views/StudentAccounts/studentfeedashBoard/statement";
import SchoolIcon from '@mui/icons-material/School';
import DownloadFile from "@/app/components/views/StudentAccounts/studentfeedashBoard/DownloadFile" ;
import TopCards from "@/app/components/views/StudentAccounts/studentfeedashBoard/TopCards";
import { Assignment, AttachMoney, Description, FilePresent, VerifiedUser } from "@mui/icons-material";
import { lighten, darken } from '@mui/system';
import ArticleIcon from '@mui/icons-material/Article';
import FeeDashBoard from "@/app/components/views/StudentAccounts/studentfeedashBoard/FeeDashBoard";


const page = () => {


  // const theme = useTheme();
  // const router = useRouter();
  // const pathName=usePathname();
  return (
    (<PageContainer
      title="LPU UMS :: Student Fee Dashboard"
    >
      <FeeDashBoard/>
    </PageContainer>)
  );
}

export default page;