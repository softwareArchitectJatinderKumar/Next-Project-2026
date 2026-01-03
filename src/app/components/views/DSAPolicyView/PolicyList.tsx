'use client'
import React, { useEffect } from 'react';
import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
  Typography,
  Chip,
  LinearProgress,
  Menu,
  MenuItem,
  IconButton,
  ListItemIcon,
  Button,
  useTheme,
} from '@mui/material';
import { Box, margin, Stack, useMediaQuery } from '@mui/system';
import {
  IconArrowBackUp,
  IconCheck,
  IconDotsVertical,
  IconEdit,
  IconPlus,
  IconTrash,
  IconX,
} from '@tabler/icons-react';
import { blue, grey, red } from '@mui/material/colors';
import { Policy } from '@mui/icons-material';
import { set } from 'lodash';
import { GetfrmDSAStudentPolicy, GetfrmDSAStudentPolicyFileDetails } from '@/app/actions/dsaPolicyViewActions/DSAStudentPolicyViewActions'
import axios from '@/utils/axios';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';

type DataType = {
  sNo: number;
  id: number;
  panelName: string;
  fileDescription: string;
  filepath: string;
  fileName: string;
  postedOn: string;
  scope: string;
}



const PolicyList = ({ searchTopic, policyType }: { searchTopic: any, policyType: string }) => {
  console.log('serachtopic is', JSON.stringify(searchTopic));
  console.log('PolicyType is', JSON.stringify(policyType));
  const theme = useTheme();
  const { data: session } = useSession();
  const isXs = useMediaQuery("(max-width:600px)")
  const [anchorEl, setAnchorEl] = React.useState<DataType[]>();

  useEffect(() => {
    const fetchList = async () => {
      debugger;
      let payload;
      if (policyType == "panelView") {
        payload = {
          routeKey: "academic.DSAPolicyDetail",
          method: "Post",
          body: {
            Type: "PanelWise",
            PanelID: searchTopic.id,
            FileFor: "S",
            PanelName: searchTopic.panelName
          },
          IsFormData: false
        };
      }
      else {
        payload = {
          routeKey: "academic.DSAPolicyDetail",
          method: "Post",
          body: {
            Type: "FileWise",
            FileID: searchTopic.fileID,
            // FileID: 65,
            FileFor: "S",
            PanelName: searchTopic.panelName
          },
          IsFormData: false
        };
      }
      console.log(payload);

      // let payload = {
      //                "routeKey": "academic.DSAPolicyDetail",
      //                "method": "Post",
      //                "body":
      //                    { Type: "PanelView" },

      //                "IsFormData": false
      //            }
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      let splitValue = session.user.token.split("NEXT2121ANG");
      //  const credentialsJson = JSON.stringify(formfields);
      const credentialsJson = JSON.stringify(payload);

      // Encrypt the data
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      //  const data = await GetfrmDSAStudentPolicyFileDetails("GetDSAPolicyFileDetails", policyType, searchTopic);  
      const response = await GetfrmDSAStudentPolicyFileDetails(Data);
      if (response.status === "success") {
        const splitValue1 = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue1[1]
        );
        const parsedDataa = JSON.parse(decryptedData);
        //    console.log('data returned is',JSON.stringify(parsedDataa));
        setAnchorEl(parsedDataa);
      }
      // console.log(data)
    }
    fetchList();
  }, [searchTopic])

  return (

    <TableContainer sx={{ width: '95%', borderRadius: 1 }}>
      <Table aria-label="simple table" >
        {!isXs && <TableHead>
          <TableRow sx={{ bgcolor: theme.palette.grey[300], borderRadius: 2, gap: 2, border: 'none', borderBottom: 'none', p: 0, m: 0, }}>
            <TableCell width={'10%'}>
              <Typography variant="h6" >S No.</Typography>
            </TableCell>
            <TableCell width={'30%'}>
              <Typography variant="h6" >Policy Name</Typography>
            </TableCell>
            <TableCell width={'47%'}>
              <Typography variant="h6" >Policy Scope</Typography>
            </TableCell>
            <TableCell align='center' width={'13%'}>
              <Typography variant="h6" >View Policy</Typography>
            </TableCell>
          </TableRow>
        </TableHead>}
        <TableBody sx={{ m: 0 }}>
          {anchorEl?.map((anchorEl, key) => (

            (isXs ?
              <TableRow
                key={anchorEl.sNo}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5,
                  px: 2,
                  py: 2,
                  my: 2,
                  borderRadius: 2,
                  boxShadow: 3,
                  bgcolor: theme.palette.mode === "dark" ? theme.palette.background.paper : grey[100],
                  overflow: 'hidden',
                  border: 'none',
                  '& td, & th': { borderBottom: 'none', p: 0 },
                }}
              >
                <TableCell>
                  <Box display="grid" gridTemplateColumns={"1fr 3fr"} gap={2} alignItems="center" width={'100%'}>
                    <Typography variant="body2" color="text.secondary">Policy No:</Typography>
                    <Typography variant="subtitle1" fontWeight={600}>{anchorEl.sNo}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="grid" gridTemplateColumns={"1fr 3fr"} gap={2} alignItems="center" width={'100%'}>
                    <Typography variant="body2" color="text.secondary">Policy No:</Typography>
                    <Typography variant="subtitle1" fontWeight={600}>{anchorEl.fileDescription}</Typography>
                  </Box>
                </TableCell>

                <TableCell>
                  <Box display="grid" gridTemplateColumns={"1fr 3fr"} gap={2} alignItems="flex-start" width={'100%'}>
                    <Typography variant="body2" color="text.secondary">Scope:</Typography>
                    <Typography variant="subtitle1" fontWeight={600}>{anchorEl.scope}</Typography>
                  </Box>
                </TableCell>



                <TableCell>
                  <Box display="grid" gridTemplateColumns={"1fr 3fr"} gap={2} alignItems="flex-start" >
                    <Typography variant="body2" color="text.secondary">View Policy:</Typography>
                    <Chip
                      label="View"
                      color="primary"
                      component="a"
                      size='medium'
                      // href={`https://files.lpu.in/umsweb/${anchorEl.filepath}`}
                      href={`https://files.lpu.in/${anchorEl.filepath.replace(/^~\//, "")}`}
                      target="_blank"
                      //rel="noopener noreferrer"
                      clickable

                    />
                  </Box>
                </TableCell>
              </TableRow>
              :
              <TableRow key={anchorEl.sNo} sx={{ '&:last-child td, &:last-child th': { border: 0 }, display: { xs: 'table-row' }, width: '100%', gap: 2, borderRadius: 1, bgcolor: theme.palette.grey[100], border: 'none', borderBottom: 'none', p: 0, m: 0, }}>
                <TableCell align='center' width={'10%'} sx={{ paddingX: 1 }}>
                  <Typography variant="subtitle1" color="textPrimary" fontWeight={600} >
                    {anchorEl.sNo}
                  </Typography>
                </TableCell>
                <TableCell width={'30%'} sx={{ paddingX: 1 }}>
                  <Typography variant="subtitle1" color="textPrimary" fontWeight={600} >
                    {anchorEl.fileDescription}
                  </Typography>
                </TableCell>
                <TableCell width={'47%'} sx={{ paddingXg: 1 }}>
                  <Typography variant="subtitle1" >{anchorEl.scope}</Typography>
                </TableCell>
                <TableCell align='center' width={'13%'} sx={{ paddingX: 1 }}>
                  <Chip
                    label="View"
                    color="primary"
                    component="a"
                    //  href={`https://files.lpu.in/umsweb/${anchorEl.filepath}`}
                    href={`https://files.lpu.in/${anchorEl.filepath.replace(/^~\//, "")}`}
                    target="_blank"
                    //    rel="noopener noreferrer"
                    clickable
                  />
                </TableCell>
              </TableRow>)
          ))}
        </TableBody>
      </Table>
    </TableContainer>

  );
};

export default PolicyList;
