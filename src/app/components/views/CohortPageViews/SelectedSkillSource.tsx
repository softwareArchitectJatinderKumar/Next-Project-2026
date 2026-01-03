import { useSession } from "next-auth/react";
import React, { useEffect, useRef, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, TableContainer, } from "@mui/material";
import { Box } from "@mui/material";
import { useTheme } from "@mui/material";
import { useMediaQuery } from "@mui/material";
import { DialogTitle } from "@mui/material";
import { DialogContent } from "@mui/material";
import { Dialog } from "@mui/material";
import { Button } from "@mui/material";
import { Drawer } from "@mui/material";
import { IconButton } from "@mui/material";
import { Typography } from "@mui/material";
import { Tooltip } from "@mui/material";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { IconChevronDown, IconPlus } from "@tabler/icons-react";
import { decryptDataforResponse, encryptData, } from "@/app/api/services/auth/Encrptdecrpt";
import Link from "@mui/material/Link";
import AddSkillSource from "./AddSkillSource";
import { getskillsourcesAction } from "@/app/actions/cohortAction/SelectCohortAction/getselectedcohortdataAction";
import UpdateSkillTimeline from "./UpdateSkillTimeline";
import { Cohort, CohortSkill, SkillSource, } from "@/app/api/interfaces/academic/studentCohort/interface";
interface SkillSourcesProps {
  selectedCohortId: string;
}
const SkillSources: React.FC<SkillSourcesProps> = ({ selectedCohortId }) => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [skillSources, setSkillSources] = useState<any[]>([]);
  const { data: session } = useSession();
  const isDataFetched = useRef(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedSource, setSelectedSource] = useState<SkillSource | null>(
    null
  );
  const [isTimelineDialogOpen, setIsTimelineDialogOpen] = useState(false);
  const [selectedCohort, setSelectedCohort] = useState<CohortSkill>();
  const [reload, setReload] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));


  useEffect(() => {
    if (selectedCohortId === undefined || selectedCohortId === null) return;
    isDataFetched.current = false;
    const fetchData = async (): Promise<void> => {
      if (isDataFetched.current) return;
      if (!session?.user?.token) {
        throw new Error("Session or token is missing");
      } else {
        try {
          setLoading(true);
          const formData = {
            routeKey: "cohort.GetSkillSources",
            method: "Get",
            body: {
              CohortId: selectedCohortId,
            },
            IsFormData: false,
            IsQueryString: true,
          };
          const credentialsJson = JSON.stringify(formData);

          let splitValue = session.user.token.split("NEXT2121ANG");
          const { Data } = encryptData(credentialsJson, splitValue[1]);
          const response = await getskillsourcesAction(Data);
          if (response.status === "success") {
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            setSkillSources(parsedData);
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
    };

    if (session?.user?.token) {
      fetchData();
    }
  }, [selectedCohortId, session?.user?.token]);
  const handleOpenTimelineDialog = (
    source: SkillSource,
    skill: CohortSkill
  ) => {
    setSelectedSource(source);
    setSelectedCohort(skill);
    setIsTimelineDialogOpen(true);
  };
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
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
          Skills in Selected Cohorts
        </Typography>
        <Tooltip title="Add New Skill" arrow>
          <IconButton color="primary" onClick={() => setIsDrawerOpen(true)}>
            <IconPlus size={30} />
          </IconButton>
        </Tooltip>
      </Box>
      {skillSources?.length > 0 ? (
        <Box sx={{ "& .MuiAccordion-root": { mb: 2 } }}>
          {skillSources.map((cohort: any) => (
            <Accordion key={cohort?.id}>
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
                  <Box sx={{ "& .MuiAccordion-root": { mb: 1.5 } }}>
                    {cohort.cohortSkills?.map((skill: any) => (
                      <Accordion key={skill.id}>
                        <AccordionSummary expandIcon={<IconChevronDown />}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              width: "100%",
                              p: 1.2,
                              borderColor: "divider",
                              borderRadius: 2,
                              backgroundColor: "background.paper",
                            }}
                          >
                            {/* Skill Name */}
                            <Tooltip title={skill.skill} arrow placement="top">
                              <Typography
                                variant="subtitle2"
                                sx={{
                                  fontWeight: 600,
                                  fontSize: "15px",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  maxWidth: "60%",
                                }}
                              >
                                {skill.skill}
                              </Typography>
                            </Tooltip>

                            {/* Required Proficiency */}
                            <Typography
                              variant="caption"
                              sx={{
                                fontSize: "13px",
                                fontWeight: 500,
                                color: "text.secondary",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Required: <b>{skill.reqdProficiency}</b>
                            </Typography>
                          </Box>

                        </AccordionSummary>
                        <AccordionDetails>
                          <TableContainer
                            sx={{
                              maxHeight: 400,
                            }}
                          >
                            <Table
                              stickyHeader
                              aria-label="sticky table"
                              sx={{
                                whiteSpace: {
                                  xs: "nowrap",
                                  sm: "unset",
                                },
                              }}
                            >
                              <TableHead>
                                <TableRow>
                                  <TableCell>
                                    <Typography variant="h6">
                                      Source Name
                                    </Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="h6">Term</Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="h6">Grade</Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="h6">URL</Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="h6">
                                      Start Date
                                    </Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="h6">
                                      EndDate
                                    </Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="h6">Action</Typography>
                                  </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {skill.cohortSkillSources?.map((source: any) => (
                                  <TableRow key={source.id}>
                                    <TableCell>
                                      <Typography
                                        color="textSecondary"
                                        fontWeight="400"
                                      >
                                        {source.sourceName || "-"}
                                      </Typography>
                                    </TableCell>
                                    <TableCell>
                                      <Typography
                                        color="textSecondary"
                                        fontWeight="400"
                                      >
                                        {source.term || "-"}
                                      </Typography>
                                    </TableCell>
                                    <TableCell>
                                      <Typography
                                        color="textSecondary"
                                        fontWeight="400"
                                      >
                                        {source.grade || "-"}
                                      </Typography>
                                    </TableCell>
                                    <TableCell>
                                      {source.url ? (
                                        <Tooltip
                                          title={source.url}
                                          arrow
                                          placement="top"
                                        >
                                          <Typography
                                            color="textSecondary"
                                            fontWeight="400"
                                            component="div"
                                          >
                                            <Link
                                              href={source.url}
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
                                              {source.url}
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
                                    <TableCell>
                                      <Typography
                                        color="textSecondary"
                                        fontWeight="400"
                                      >
                                        {source.startDate
                                          ? new Date(
                                            source.startDate
                                          ).toLocaleDateString("en-US")
                                          : "-"}
                                      </Typography>
                                    </TableCell>
                                    <TableCell>
                                      <Typography
                                        color="textSecondary"
                                        fontWeight="400"
                                      >
                                        {source.endDate
                                          ? new Date(
                                            source.endDate
                                          ).toLocaleDateString("en-US")
                                          : "-"}
                                      </Typography>
                                    </TableCell>
                                    <TableCell>
                                      {/* Actions Column */}
                                      {source.type === "E" &&
                                        source.startDate === null && (
                                          <Button
                                            variant="contained"
                                            color="secondary"
                                            onClick={() => {
                                              setIsTimelineDialogOpen(true);
                                              handleOpenTimelineDialog(
                                                source,
                                                skill
                                              );
                                            }}
                                          >
                                            Add
                                          </Button>
                                        )}
                                      {source.startDate &&
                                        source.endDate &&
                                        source.type === "E" && (
                                          <Button
                                            variant="outlined"
                                            color="primary"
                                            onClick={() => {
                                              setIsTimelineDialogOpen(true);
                                              handleOpenTimelineDialog(
                                                source,
                                                skill
                                              );
                                            }}
                                          >
                                            Edit
                                          </Button>
                                        )}
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </AccordionDetails>
                      </Accordion>
                    ))}
                  </Box>
                </AccordionDetails>
              )}
              {isMobile && (
                // Optional: Show a simplified version for mobile
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {cohort.cohortSkills.map((skill: any) =>
                    skill.cohortSkillSources.map((source: any) => (
                      <Box
                        key={source.id}
                        sx={{
                          border: "1px solid #ddd",
                          borderRadius: 1,
                          p: 2,
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            wordBreak: "break-word",
                            overflowWrap: "break-word",
                            fontSize: "13px",
                            fontWeight: "bold",
                            whiteSpace: "normal",
                          }}
                        >
                          {skill.skill || "-"}
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="subtitle2"
                            sx={{
                              wordBreak: "break-word",
                              overflowWrap: "break-word",
                              fontWeight: "bold",
                              fontSize: "13px",
                              whiteSpace: "normal",
                            }}
                          >
                            Source Name:
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              wordBreak: "break-word",
                              overflowWrap: "break-word",
                              fontSize: "13px",
                              whiteSpace: "normal",
                            }}
                          >
                            {source.sourceName || "-"}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="subtitle2">Term:</Typography>
                          <Typography>{source.term || "-"}</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="subtitle2">Grade:</Typography>
                          <Typography>{source.grade || "-"}</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="subtitle2">URL:</Typography>
                          {source.url ? (
                            <Link
                              href={source.url}
                              sx={{
                                maxWidth: "150px",
                                textOverflow: "ellipsis",
                                overflow: "hidden",
                              }}
                            >
                              {source.url}
                            </Link>
                          ) : (
                            <Typography>-</Typography>
                          )}
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="subtitle2">
                            Start Date:
                          </Typography>
                          <Typography>
                            {source.startDate
                              ? new Date(source.startDate).toLocaleDateString(
                                "en-US"
                              )
                              : "-"}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="subtitle2">End Date:</Typography>
                          <Typography>
                            {source.endDate
                              ? new Date(source.endDate).toLocaleDateString(
                                "en-US"
                              )
                              : "-"}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            mt: 1,
                          }}
                        >
                          {source.type === "E" && source.startDate === null && (
                            <Button
                              variant="contained"
                              color="secondary"
                              size="small"
                              onClick={() => {
                                setIsTimelineDialogOpen(true);
                                handleOpenTimelineDialog(source, skill);
                              }}
                            >
                              Add
                            </Button>
                          )}
                          {source.startDate &&
                            source.endDate &&
                            source.type === "E" && (
                              <Button
                                variant="outlined"
                                color="primary"
                                size="small"
                                onClick={() => {
                                  setIsTimelineDialogOpen(true);
                                  handleOpenTimelineDialog(source, skill);
                                }}
                              >
                                Edit
                              </Button>
                            )}
                        </Box>
                      </Box>
                    ))
                  )}
                </Box>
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
            <AddSkillSource
              selectedCohortId={selectedCohortId}
              skillSourceData={skillSources}
              onClose={() => setIsDrawerOpen(false)}
              setReload={setReload}
            />
          </Drawer>
          {/* Dialog for UpdateSkillTimeline */}
          <Dialog
            open={isTimelineDialogOpen}
            onClose={() => setIsTimelineDialogOpen(false)}
          >
            <DialogTitle>{selectedSource?.type === "E"}</DialogTitle>
            <DialogContent>
              {selectedSource && (
                <UpdateSkillTimeline
                  skillSource={selectedSource} // Pass the selected source to the component
                  onClose={() => setIsTimelineDialogOpen(false)} // Callback to close the dialog
                  cohortSkill={selectedCohort}
                  setReload={setReload}
                />
              )}
            </DialogContent>
          </Dialog>
        </Box >
      ) : (
        <Typography
          variant="h6"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            fontWeight: 500,
            mt: 2,
            letterSpacing: 0.5,
          }}
        >
          No cohort data available
        </Typography>
      )}
    </>
  );
};

export default SkillSources;
