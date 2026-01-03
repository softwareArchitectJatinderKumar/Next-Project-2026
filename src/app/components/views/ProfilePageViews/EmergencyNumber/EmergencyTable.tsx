'use client'
import React, { useState } from 'react';
import {
  TableContainer,
  Table,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  TableHead,
  Button,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { Box, Stack } from '@mui/system';
import { TableType, basicsTableData, EnTableType, EnhancedTableData, WomenHelpCenter, FireAndSafety } from './tableData';
import AddCallIcon from '@mui/icons-material/AddCall';
import { Icon, } from "@iconify/react";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Link from 'next/link';
import CloseIcon from "@mui/icons-material/Close";
import {
  IconPhoneFilled,
} from "@tabler/icons-react";
import MailIcon from '@mui/icons-material/Mail';
import Scrollbar from '@/app/components/custom-scroll/Scrollbar';
const basics: TableType[] = basicsTableData;

const basics2: EnTableType[] = EnhancedTableData;

const basics3: EnTableType[] = WomenHelpCenter;

const basics4: EnTableType[] = FireAndSafety;



const EmergencyTable = () => {

  const [isOpen, setIsOpen] = useState(false);


  return (
    <>

      <Button
        variant="contained"
        sx={{
          borderRadius: "38%", bgcolor: "success.light", color: "success.main", minWidth: "50px", height: "50px", display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
        onClick={() => setIsOpen(true)}
      >
        <Icon icon="material-symbols:e911-emergency-outline" width="20" height="20" />
      </Button>
      <Typography
        variant="subtitle2"
        fontWeight={600}
        color="textPrimary"
        className="text-hover"
        noWrap
        sx={{
          width: "240px",
          marginLeft: 2,
        }}
        onClick={() => setIsOpen(true)}
      >
        Emergency Number
      </Typography>


      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        PaperProps={{ sx: { width: "100%", height: "90%", padding: "2px" } }}
        maxWidth="lg"
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          Emergency Number

          <IconButton
            aria-label="close"
            color="primary"
            size="small"
            sx={{ p: 0.5, ml: "auto" }}
            onClick={() => setIsOpen(false)}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ padding: 0, fontSize: { sm: "1px" } }}>
          <Scrollbar sx={{ height: '100%' }}>
            {/* Table 1 */}
            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <AddCallIcon
                  sx={{
                    marginRight: "5px",
                    marginTop: { xs: "2px", lg: "2px" },
                    color: "primary.main",
                  }}
                />


                <Typography component="span" fontWeight={600} color="primary.main">
                  Residential Facilities
                </Typography>
              </AccordionSummary>
              <AccordionDetails>

                <TableContainer sx={{ margin: "5px" }}>
                  <Table
                    aria-label="simple table"
                    sx={{
                      width: '100%',

                    }}

                  >
                    <TableHead >
                      <TableRow  >
                        <TableCell sx={{
                          textAlign: 'center',
                          padding: { xs: '1px', sm: '2px' },
                          wordBreak: 'break-word',
                        


                        }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: "Bold"  ,  color:"primary.main"}}>Hostel</Typography>
                        </TableCell>
                        <TableCell sx={{
                          textAlign: 'center',
                          padding: { xs: '1px', sm: '2px' },
                          wordBreak: 'break-word',
                        }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: "Bold" ,  color:"primary.main"}}>Block</Typography>
                        </TableCell>
                        <TableCell sx={{
                          textAlign: 'center',
                          padding: { xs: '1px', sm: '2px' },
                          wordBreak: 'break-word',
                        }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: "Bold" ,  color:"primary.main"}}><IconPhoneFilled size={21} /></Typography>
                          {/* <Typography variant="body2" sx={{ fontWeight: "Bold" }}>(In case of emergency)</Typography> */}

                        </TableCell>
                        <TableCell sx={{
                          textAlign: 'center',
                          padding: { xs: '1px', sm: '2px' },
                          wordBreak: 'break-word',
                        }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: "Bold" ,  color:"primary.main"}}><Icon icon="vaadin:phone-landline" style={{ fontSize: "25px" }} /></Typography>
                          <Typography sx={{ fontWeight: "Bold" ,  color:"primary.main"}}>{"("}8:00 am to 10:00 pm{')'}</Typography>


                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {basics.map((basic) => (
                        <TableRow key={basic.id}>
                          {/* Hostel Column */}
                          <TableCell sx={{
                            textAlign: 'center',
                            padding: { xs: '1px', sm: '2px' },
                            wordBreak: 'break-word',
                          }}
                          >
                            <Typography variant="body2" fontWeight={400}>{basic.name}</Typography>
                          </TableCell>

                          {/* Block Column */}
                          <TableCell sx={{
                            textAlign: 'center',
                            padding: { xs: '1px', sm: '2px' },
                            wordBreak: 'break-word',
                          }}
                          >
                            <Stack direction="column" spacing={1} alignItems="center">
                              {basic.teams?.map((team) => (
                                <Typography
                                  key={team.id}
                                  variant="body2"
                                  fontWeight={400}
                                  sx={{
                                    bgcolor: team.color,
                                    padding: "5px 10px",
                                    borderRadius: "5px",
                                    minWidth: "50px",
                                  }}
                                >
                                  {team.text}
                                </Typography>
                              ))}
                            </Stack>
                          </TableCell>

                          {/* Landline Number Column */}
                          <TableCell sx={{
                            textAlign: 'center',
                            padding: { xs: '1px', sm: '2px' },
                            wordBreak: 'break-word',
                          }}
                          >
                            <Typography variant="body2" fontWeight={400} href={`tel:${basic.budget}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}>{basic.budget}</Typography>
                          </TableCell>

                          {/* Mobile Number Column */}
                          <TableCell sx={{
                            textAlign: 'center',
                            padding: { xs: '1px', sm: '2px' },
                            wordBreak: 'break-word',
                          }}
                          >

                            <Stack direction="column" spacing={1} alignItems="center">
                              {Array.isArray(basic.pname) ? (
                                basic.pname.map((team) => (
                                  <Typography
                                    key={team.id}
                                    variant="body2"
                                    fontWeight={400}
                                    sx={{
                                      minWidth: "50px",
                                      padding: "5px",
                                    }}
                                    href={`tel:${team.text}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}
                                  >
                                    {team.text}
                                  </Typography>
                                ))
                              ) : (
                                <Typography variant="body2" fontWeight={400} href={`tel:${basic.pname}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}>{basic.pname}</Typography>
                              )}
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

              </AccordionDetails>
            </Accordion>


            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <AddCallIcon
                  sx={{
                    marginRight: "5px",
                    marginTop: { xs: "2px", lg: "2px" },
                    color: "primary.main",
                  }}
                />
                <Typography component="span" fontWeight={600} color="primary.main">
                  Hospital
                </Typography>
              </AccordionSummary>
              <AccordionDetails>

                <TableContainer sx={{ margin: "5px" }}>
                  <Table
                    aria-label="simple table"
                    sx={{
                      width: '100%',

                      whiteSpace: { xs: 'normal', sm: 'nowrap' },
                    }}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: "Bold",  color:"primary.main" }}>Department / Official</Typography>
                        </TableCell>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: "Bold",  color:"primary.main" }}><IconPhoneFilled size={21} /></Typography>
                        </TableCell>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: "Bold",  color:"primary.main" }}><Icon icon="vaadin:phone-landline" style={{ fontSize: "25px" }}></Icon></Typography>
                          <Typography variant="body2" sx={{ fontWeight: "Bold" ,  color:"primary.main"}}>{"("} 24×7 {")"}</Typography>

                        </TableCell>

                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {basics2.map((basic) => (
                        <TableRow key={basic.id}>
                          {/* Hostel Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Typography variant="body2" fontWeight={400}>{basic.name}</Typography>
                          </TableCell>

                          {/* Block Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Typography variant="body2" fontWeight={400} href={`tel:${basic.budget}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}>{basic.budget}</Typography>
                          </TableCell>

                          {/* Landline Number Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Stack direction="column" spacing={1} alignItems="center">
                              {Array.isArray(basic.pname) ? (
                                basic.pname.map((team) => (
                                  <Typography
                                    key={team.id}
                                    variant="body2"
                                    fontWeight={400}
                                    sx={{
                                      minWidth: "50px",
                                      padding: "5px",
                                    }}
                                    href={`tel:${team.text}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}
                                  >
                                    {team.text}
                                  </Typography>
                                ))
                              ) : (
                                <Typography variant="body2" fontWeight={400} href={`tel:${basic.pname}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}>{basic.pname}</Typography>
                              )}
                            </Stack>
                          </TableCell>


                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>


              </AccordionDetails>
            </Accordion>


            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <AddCallIcon
                  sx={{
                    marginRight: "5px",
                    marginTop: { xs: "2px", lg: "2px" },
                    color: "primary.main",
                  }}
                />
                <Typography component="span" fontWeight={600} color="primary.main">
                  Women Help Center and Safety Cell
                </Typography>
              </AccordionSummary>
              <AccordionDetails>

                <TableContainer sx={{ margin: "5px" }}>
                  <Table
                    aria-label="simple table"
                    sx={{
                      width: '100%',

                      whiteSpace: { xs: 'normal', sm: 'nowrap' },
                    }}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: "Bold",  color:"primary.main" }}>Official</Typography>
                        </TableCell>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: "Bold",  color:"primary.main" }}><IconPhoneFilled size={21} /></Typography>
                        </TableCell>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: "Bold" ,  color:"primary.main"}}> <Icon icon="vaadin:phone-landline" style={{ fontSize: "25px", verticalAlign: "middle", marginRight: 1 }}></Icon></Typography>
                          <Typography variant="body2" sx={{ fontWeight: "Bold",  color:"primary.main" }}>( 9:00 am -5:00 pm)</Typography>

                        </TableCell>

                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {basics3.map((basic) => (
                        <TableRow key={basic.id}>
                          {/* Hostel Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Typography variant="body2" fontWeight={400}>{basic.name}</Typography>
                          </TableCell>

                          {/* Block Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Typography variant="body2" fontWeight={400} href={`tel:${basic.budget}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}>{basic.budget}</Typography>
                          </TableCell>

                          {/* Landline Number Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Stack direction="column" spacing={1} alignItems="center">
                              {Array.isArray(basic.pname) ? (
                                basic.pname.map((team) => (
                                  <Typography
                                    key={team.id}
                                    variant="body2"
                                    fontWeight={400}
                                    sx={{
                                      minWidth: "50px",
                                      padding: "5px",
                                    }}
                                    href={`tel:${team.text}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}
                                  >
                                    {team.text}
                                  </Typography>
                                ))
                              ) : (
                                <Typography variant="body2" fontWeight={400} href={`tel:${basic.pname}`} component={Link} style={{ color: "inherit", textDecoration: "none" }} >{basic.pname}</Typography>
                              )}
                            </Stack>
                          </TableCell>


                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <AddCallIcon
                  sx={{
                    marginRight: "5px",
                    marginTop: { xs: "2px", lg: "2px" },
                    color: "primary.main",
                  }}
                />
                <Typography component="span" fontWeight={600} color="primary.main">
                  Fire and Safety Cell
                </Typography>
              </AccordionSummary>
              <AccordionDetails>

                <TableContainer sx={{ margin: "5px" }}>
                  <Table
                    aria-label="simple table"
                    sx={{
                      width: '100%',

                      whiteSpace: { xs: 'normal', sm: 'nowrap' },
                    }}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: " Bold",  color:"primary.main" }}>Official</Typography>
                        </TableCell>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: " Bold",  color:"primary.main" }}><IconPhoneFilled size={21} /></Typography>
                        </TableCell>
                        <TableCell sx={{ width: "25%", textAlign: "center" }}>
                          <Typography variant="body2" sx={{ fontWeight: " Bold",  color:"primary.main" }}><Icon icon="vaadin:phone-landline" style={{ fontSize: "25px" }} /></Typography>
                          <Typography variant="body2" sx={{ fontWeight: "Bold",color:"primary.main" }}>{"("} 24×7 {")"}</Typography>

                        </TableCell>

                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {basics4.map((basic) => (
                        <TableRow key={basic.id}>
                          {/* Hostel Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Typography variant="body2" fontWeight={400}>{basic.name}</Typography>
                          </TableCell>

                          {/* Block Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Typography variant="body2" fontWeight={400} href={`tel:${basic.budget}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}>{basic.budget}</Typography>
                          </TableCell>

                          {/* Landline Number Column */}
                          <TableCell sx={{ textAlign: "center", padding: "10px" }}>
                            <Stack direction="column" spacing={1} alignItems="center">
                              {Array.isArray(basic.pname) ? (
                                basic.pname.map((team) => (
                                  <Typography
                                    key={team.id}
                                    variant="body2"
                                    fontWeight={400}
                                    sx={{
                                      minWidth: "50px",
                                      padding: "5px",
                                    }}
                                    href={`tel:${team.text}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}
                                  >
                                    {team.text}
                                  </Typography>
                                ))
                              ) : (
                                <Typography variant="body2" fontWeight={400} href={`tel:${basic.pname}`} component={Link} style={{ color: "inherit", textDecoration: "none" }}>{basic.pname}</Typography>
                              )}
                            </Stack>
                          </TableCell>


                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <AddCallIcon
                  sx={{
                    marginRight: "5px",
                    marginTop: { xs: "2px", lg: "2px" },
                    color: "primary.main",
                  }}
                />
                <Typography component="span" fontWeight={600} color="primary.main">
                  Fee related queries:
                </Typography>
              </AccordionSummary>

              <AccordionDetails>


                <Box sx={{ justifyContent: "center", m: 1, pt: 1 }}>

                  {/* ROW 1 */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", lg: "row" },
                      alignItems: { xs: "flex-start", lg: "center" },
                      gap: { xs: 1, lg: 4 },
                      justifyContent: "center"
                    }}
                  >
                    <Typography>Help Desk</Typography>

                    <Typography sx={{color:"primary.main"}}>
                      <Link
                        href="tel:+01824-444337"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        <Icon
                          icon="vaadin:phone-landline"
                          style={{ fontSize: 22, verticalAlign: "middle", marginRight: 6 }}
                        />
                        01824-444337 (9:00 am to 5:00 pm)
                      </Link>
                    </Typography>

                    <Typography sx={{color:"primary.main"}}>
                      <Link
                        href="mailto:helpdesk.accounts@lpu.co.in"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        <MailIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                        helpdesk.accounts@lpu.co.in
                      </Link>
                    </Typography>
                  </Box>

                  {/* ROW 2 */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", lg: "row" },
                      alignItems: { xs: "flex-start", lg: "center" },
                      gap: { xs: 1, lg: 4 },
                      justifyContent: "center",
                      mt: 1
                    }}
                  >
                    <Typography>Mr. Krishan Lal (Coordinator of Department)</Typography>

                    <Typography sx={{color:"primary.main"}}>
                      <Link
                        href="tel:+8054848002"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        <IconPhoneFilled
                          size={22}
                          style={{ verticalAlign: "middle", marginRight: 6 }}
                        />
                        8054848002
                      </Link>
                    </Typography>

                    <Typography sx={{color:"primary.main"}}>
                      <Link
                        href="mailto:krishan.lal@lpu.co.in"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        <MailIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                        krishan.lal@lpu.co.in
                      </Link>
                    </Typography>
                  </Box>

                  {/* ROW 3 */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", lg: "row" },
                      alignItems: { xs: "flex-start", lg: "center" },
                      gap: { xs: 1, lg: 4 },
                      justifyContent: "center",
                      mt: 1
                    }}
                  >
                    <Typography>Mr. Manohar Sharma (Head of Division)</Typography>

                    <Typography sx={{color:"primary.main"}}>
                      <Link
                        href="tel:+9876740040"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        <IconPhoneFilled
                          size={22}
                          style={{ verticalAlign: "middle", marginRight: 6 }}
                        />
                        9876740040
                      </Link>
                    </Typography>

                    <Typography sx={{color:"primary.main"}}>
                      <Link
                        href="mailto:cgm.lovely@gmail.com"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        <MailIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                        cgm.lovely@gmail.com
                      </Link>
                    </Typography>
                  </Box>

                </Box>



              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <AddCallIcon
                  sx={{
                    marginRight: "5px",
                    marginTop: { xs: "2px", lg: "2px" },
                    color: "primary.main",
                  }}
                />
                <Typography component="span" fontWeight={600} color="primary.main">
                  Division of Student Relationship:
                </Typography>
              </AccordionSummary>
              <AccordionDetails>


                <Box sx={{ textAlign: "center", my: 2 }}>
                  {/* Email */}
                  <Link
                    href="mailto:parents@lpu.co.in"
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    <Typography
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 1,
                        my: 1,
                        color:"primary.main"
                      }}
                    >
                      <MailIcon sx={{ mb: "2px" }}  />
                      parents@lpu.co.in
                    </Typography>
                  </Link>

                  {/* Phone Numbers */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", lg: "row" },
                      justifyContent: "center",
                      alignItems: "center",
                      gap: { xs: 1.5, lg: 3 },
                      mt: 1,
                    }}
                  >
                    <Link
                      href="tel:+01824-510311"
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      <Typography sx={{ display: "flex", alignItems: "center", gap: 1,color:"primary.main" }}>
                        <Icon
                          icon="vaadin:phone-landline"
                          style={{ fontSize: "22px", marginBottom: "2px" }}
                        />
                        01824-510311 (9:00 am to 5:00 pm)
                      </Typography>
                    </Link>

                    <Link
                      href="tel:+7347000929"
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      <Typography sx={{ display: "flex", alignItems: "center", gap: 1 ,color:"primary.main"}}>
                        <IconPhoneFilled size={20} />
                        7347000929
                      </Typography>
                    </Link>

                    <Link
                      href="tel:+8968667777"
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      <Typography sx={{ display: "flex", alignItems: "center", gap: 1,color:"primary.main" }}>
                        <IconPhoneFilled size={20} />
                        8968667777
                      </Typography>
                    </Link>
                  </Box>
                </Box>


              </AccordionDetails>
            </Accordion>

          </Scrollbar>

        </DialogContent>
        <DialogActions>
          <Button size="large"
            variant="text"
            color="primary"

            sx={{
              whiteSpace: "nowrap",
              mt: { xs: 0, sm: 0 },
            }} onClick={() => setIsOpen(false)}  >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>

  );
};

export default EmergencyTable;
