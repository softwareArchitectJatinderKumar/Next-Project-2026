'use client'
import React from 'react';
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
  Accordion,
  AccordionDetails,
  AccordionSummary,
} from '@mui/material';
import { Box, Stack } from '@mui/system';
import {
  IconArrowBackUp,
  IconCheck,
  IconChevronDown,
  IconDotsVertical,
  IconEdit,
  IconPlus,
  IconTrash,
  IconX,
} from '@tabler/icons-react';
import { blue, grey } from '@mui/material/colors';

const rows = [
  {
    no: '12-12-2022',
    status: 'paid',
    avatar: "Scholarship Base:LPU NEST,1.00 To 1.00, Bracket-N,Top N Percent, ,Term:5,Agt Regd.No:12218512",
    cname: 'Olivia Rhye',
    email: 'olivia@ui.com',
    percent: 60,
  },
  {
    no: '12-9-2022',
    status: 'cancelled',
    avatar: "Fee and Other Charges,B.Tech. (Computer Science and Engineering) 3/5,R.No:10275,Online ,07-04-2024,HDFC-44001",
    cname: 'Barbara Steele',
    email: 'steele@ui.com',
    percent: 30,
  },
  {
    no: '1-7-2022',
    status: 'paid',
    avatar: "Fee and Other Charges R.No.72863 Year: 3 Term: 5",
    cname: 'Leonard Gordon',
    email: 'olivia@ui.com',
    percent: 45,
  },

];

const Table1 = () => {

  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };


  const [expanded, setExpanded] = React.useState<string | false>(false);
  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };
  return (

    <TableContainer sx={{ width: '100%', bgcolor: theme.palette.background.paper, p: 2, borderRadius: 1 }}>
      <Box sx={{ px: 2, py: 1, display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant='h4'>Statment of account</Typography>
        <Button sx={{ px: 2 }}>view all</Button>

      </Box>
      <Table aria-label="simple table">
        <TableHead>
          <TableRow >
            <TableCell >
              <Typography textAlign="center" variant="h6">Date</Typography>
            </TableCell>
            <TableCell >
              <Typography textAlign="center" variant="h6">Narration</Typography>
            </TableCell>
            <TableCell >
              <Typography textAlign="center" variant="h6">Debit</Typography>
            </TableCell>
            <TableCell >
              <Typography textAlign="center" variant="h6">Credit</Typography>
            </TableCell>
            <TableCell >
              <Typography textAlign="center" variant="h6">Balance</Typography>
            </TableCell>

          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (


            <TableRow key={row.no} sx={{ height: 'min-content' }}>
              <TableCell scope="row" sx={{ p: 2, borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
                <Typography sx={{ whiteSpace: "nowrap" }} variant="subtitle1" color="textPrimary" fontWeight={600}>
                  {row.no}
                </Typography>
              </TableCell>
              <TableCell sx={{ p: 2, borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
                <Typography variant="body2" color="textPrimary" fontWeight={400}>
                  {row.avatar}
                </Typography>
              </TableCell>
              <TableCell sx={{ p: 2, textAlign: "center", borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
                <Stack direction="row" spacing={1}>
                  {/* <Avatar src={row.avatar} alt={row.avatar} sx={{ width: 42, height: 42 }} /> */}
                  <Box>
                    <Typography width={"100%"} textAlign="center" variant="h6">{50000}</Typography>
                    {/* <Typography variant="subtitle1" color="textSecondary">
                        {row.email}
                      </Typography> */}
                  </Box>
                </Stack>
              </TableCell>
              <TableCell sx={{ p: 2, textAlign: "center", borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
                <Stack direction="row" alignItems="center" spacing={1}>

                  <Typography width={"100%"} textAlign="center" variant="subtitle2" color="textSecondary">
                    1000
                  </Typography>
                </Stack>
              </TableCell>
              <TableCell sx={{ p: 2, textAlign: "center", }}>
                <Stack direction="row" alignItems="center" spacing={1}>

                  <Typography textAlign="center" width={"100%"} variant="subtitle2" color="textSecondary">
                    2000
                  </Typography>
                </Stack>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>

    </TableContainer>
  );
};

export default Table1;
