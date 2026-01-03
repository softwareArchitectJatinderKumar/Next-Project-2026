import { getselectedcompaniesAction } from "@/app/actions/cohortAction/SelectCohortAction/getselectedcohortdataAction";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import React, { useEffect, useRef, useState } from "react";
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tooltip,
  Link,
  IconButton,
  Drawer,
  useTheme,
  useMediaQuery,
  Paper,
  Grid,
} from "@mui/material";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { IconChevronDown, IconPlus } from "@tabler/icons-react";
import AddMoreCompanies from "./AddCompanies";
import {
  Cohort,
} from "@/app/api/interfaces/academic/studentCohort/interface";
interface SelectedCompaniesProps {
  selectedCohortId?: string;
  onCompaniesDataChange?: (companies: any[]) => void; // Add this prop
}
const SelectedCompanies: React.FC<SelectedCompaniesProps> = ({
  selectedCohortId,
  onCompaniesDataChange,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCompanies, setSelectedCompaines] = useState<any[]>([]);
  const { data: session } = useSession();
  const isDataFetched = useRef(false);
  const theme = useTheme();
  const [reload, setReload] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  useEffect(() => {
    if (selectedCohortId === undefined || selectedCohortId === null) return;
    isDataFetched.current = false;
    const fetchData = async () => {
      if (isDataFetched.current) return;
      if (!session?.user?.token) {
        throw new Error("Session or token is missing");
      } else {
        try {
          setLoading(true);

          const formData = {
            routeKey: "cohort.GetCompanies",
            method: "Get",
            body: { CohortId: selectedCohortId || "", },
            IsFormData: false,
            IsQueryString: true,
          };
          const credentialsJson = JSON.stringify(formData);

          let splitValue = session.user.token.split("NEXT2121ANG");
          const { Data } = encryptData(credentialsJson, splitValue[1]);
          const response = await getselectedcompaniesAction(Data);
          if (response.status === "success") {
            let apiData = response.ApiData;
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            setSelectedCompaines(parsedData);
            onCompaniesDataChange?.(parsedData);
          } else {
            setError(response.message);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
          setLoading(false);
          isDataFetched.current = true;
        }
      }
    }
    if (session?.user?.token) {
      fetchData();
    }
  }, [selectedCohortId, reload, session?.user?.token]);

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" }, // Stack on small screens
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            wordBreak: "break-word",
            overflowWrap: "break-word",
            whiteSpace: "normal",
            color: "primary.main",
            pl: 2
          }}
        >
          Companies In Selected Cohorts
        </Typography>
        <Tooltip title="Add New Company" arrow>
          <IconButton color="primary" onClick={() => setIsDrawerOpen(true)}>
            <IconPlus size={30} />
          </IconButton>
        </Tooltip>
      </Box>
      {selectedCompanies && selectedCompanies?.length > 0 ? (
        <Box sx={{ "& .MuiAccordion-root": { mb: 2 } }}>
          {selectedCompanies.map((cohort: any) => (
            <Accordion key={cohort.id}>
              {/* <AccordionSummary expandIcon={<IconChevronDown />}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                    whiteSpace: "normal",
                    fontSize: "13px",
                    fontWeight: "bold",
                  }}
                >
                  {cohort.cohort}
                </Typography>
              </AccordionSummary> */}

              <AccordionSummary
                expandIcon={<IconChevronDown />}  >
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 700,
                    fontSize: "16px",
                    lineHeight: 1.4,
                    color: "text.primary",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                    ml: 2,
                    my: 2
                  }}
                >
                  {cohort.cohort}
                </Typography>
              </AccordionSummary>

              {!isMobile && (
                <AccordionDetails>
                  <Table stickyHeader aria-label="sticky table">
                    <TableHead>
                      <TableRow>
                        <TableCell>
                          <Typography variant="h6">Name</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="h6">Type</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="h6">Salary</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="h6">Website</Typography>
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {cohort?.companies?.map((source: any) => (
                        <TableRow key={source.id}>
                          <TableCell>
                            <Typography color="textSecondary" fontWeight="400">
                              {source.name || "-"}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography color="textSecondary" fontWeight="400">
                              {source.type || "-"}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography color="textSecondary" fontWeight="400">
                              {source.salary || "-"}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            {source.website ? (
                              <Tooltip
                                title={source.website}
                                arrow
                                placement="top"
                              >
                                <Typography
                                  color="textSecondary"
                                  fontWeight="400"
                                  component="div"
                                >
                                  <Link
                                    href={source.website}
                                    sx={{
                                      maxWidth: "200px",
                                      display: "block",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                      color: "primary.main",
                                      textDecoration: "none",
                                      "&:hover": {
                                        textDecoration: "underline",
                                      },
                                    }}
                                  >
                                    {source.website}
                                  </Link>
                                </Typography>
                              </Tooltip>
                            ) : (
                              <Typography
                                color="textSecondary"
                                fontWeight="400"
                              >
                                -
                              </Typography>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </AccordionDetails>
              )}
              {isMobile && (
                <Grid container spacing={2}>
                  {cohort.companies.map((source: any) => (
                    <Grid size={{ xs: 12 }} key={source.id}>
                      <Paper elevation={2} sx={{ p: 2 }}>
                        <Box
                          sx={{
                            display: "flex",
                            wordBreak: "break-word",
                            overflowWrap: "break-word",
                            justifyContent: "space-between",
                            whiteSpace: "normal",
                          }}
                        >
                          <Typography variant="subtitle2" color="textSecondary">
                            Name:
                          </Typography>
                          <Typography>{source.name || "-"}</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="subtitle2" color="textSecondary">
                            Type:
                          </Typography>
                          <Typography>{source.type || "-"}</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="subtitle2" color="textSecondary">
                            Salary:
                          </Typography>
                          <Typography>{source.salary || "-"}</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="subtitle2" color="textSecondary">
                            Website:
                          </Typography>
                          {source.website ? (
                            <Tooltip
                              title={source.website}
                              arrow
                              placement="top"
                            >
                              <Link
                                href={source.website}
                                sx={{
                                  display: "inline-block",
                                  maxWidth: "100%",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                  color: "primary.main",
                                  textDecoration: "none",
                                  "&:hover": {
                                    textDecoration: "underline",
                                  },
                                }}
                              >
                                {source.website}
                              </Link>
                            </Tooltip>
                          ) : (
                            <Typography>-</Typography>
                          )}
                        </Box>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Accordion>
          ))}

          {/* Add the Drawer component */}
          <Drawer
            anchor="right"
            open={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            sx={{
              "& .MuiDrawer-paper": {
                width: {
                  xs: "100%",
                  sm: "500px",
                },
                padding: 2,
              },
            }}
          >
            <AddMoreCompanies
              selectedCohortId={selectedCohortId || ""}
              companiesData={selectedCompanies || []}
              onClose={() => setIsDrawerOpen(false)}
              setReload={setReload}
            />
          </Drawer>
        </Box>
      ) : (
        <Typography
          variant="h6"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            fontWeight: 500,
            mt: 2,
            letterSpacing: 0.5,
            mb: 2
          }}
        >
          No cohort data available
        </Typography>
      )}
    </>
  );
};

export default SelectedCompanies;
