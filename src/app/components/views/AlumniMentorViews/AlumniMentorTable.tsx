import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme,
  Card,
  CardContent,
  Grid,
  Divider,
  Checkbox,
  DialogContent,
  DialogTitle,
  Dialog,
  Button,
  Pagination,
} from "@mui/material";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import {
  CallApiUniversal,
  CallApiUniversal_2,
  CallApiUniversal_3,
} from "@/app/actions/alumniMentorAction/AlumniMentorDataAction";
import { AppLoader } from "./Loader";

interface Mentor {
  id: number;
  name: string;
  company: string;
  designation: string;
  skills: string[];

}



interface CheckEligibility {
  result: number;
}

interface MentorTableProps {
  setSelectedMentor: (mentor: Mentor | null) => void;

}

const renderSkillChips = (skills: string[] = []) =>
  skills.length > 0 ? (
    <Box component="ul" sx={{ pl: 2, mb: 0 }}>
      {skills.map((skill, idx) => (
        <Box
          key={idx}
          component="li"
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 0.7,
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "primary.main",
              flexShrink: 0,
            }}
          />
          {/* skill text */}
          <Typography
            variant="body2"
            sx={{
              color: "text.primary",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            {skill}
          </Typography>
        </Box>
      ))}
    </Box>
  ) : (
    <Typography variant="body2" color="text.secondary">
      N/A
    </Typography>
  );



const MentorTable: React.FC<MentorTableProps> = ({ setSelectedMentor }) => {

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { data: session } = useSession();
  const [mentorTable, setMentorTable] = useState<Mentor[]>([]);
  const [eligibility, setEligibility] = useState<CheckEligibility | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedMentor, setSavedMentor] = useState<Mentor | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [autoOpened, setAutoOpened] = useState(false);
  const [page, setPage] = useState(1);
  const rowPerPage = 4;
  const [visibleMentors, setVisibleMentors] = useState<Mentor[]>([]);


  const normalizeSkills = (skills: string | string[]) =>
    Array.isArray(skills) ? skills : skills.split(",").map((s) => s.trim());

  const handleSelect = (mentorId: number) => {
    const newId = mentorId === selectedId ? null : mentorId;
    setSelectedId(newId);
    const selected = mentorTable.find((m) => m.id === newId) ?? null;
    setSelectedMentor(selected);
  };

  {/* update-05/12/25 */ }
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (!session?.user?.token) {
          throw new Error("Session or token missing");
        } else {

          const GetAlumniMentor = {
            routeKey: "alumni.GetAlumniMentor",
            method: "Get",
            body: {
              RegNo: "0",
            },
            IsFormData: false,
            IsQueryString: true,
          };

          const GetEligibility = {
            routeKey: "alumni.GetEligibility",
            method: "Get",
            body: {
              RegNo: "0",
            },
            IsFormData: false,
            IsQueryString: true,
          };

          const GetSavedMentor = {
            routeKey: "alumni.GetSavedMentor",
            method: "Get",
            body: {
              RegNo: "0",
            },
            IsFormData: false,
            IsQueryString: true,
          };


          let splitValue = session.user.token.split("NEXT2121ANG");

          const credentialsJson = JSON.stringify(GetAlumniMentor);
          const credentialsJson_1 = JSON.stringify(GetEligibility);
          const credentialsJson_2 = JSON.stringify(GetSavedMentor);

          const { Data: Data1 } = encryptData(credentialsJson, splitValue[1]);
          const { Data: Data2 } = encryptData(credentialsJson_1, splitValue[1]);
          const { Data: Data3 } = encryptData(credentialsJson_2, splitValue[1]);

          // Eligibility
          const resEligibility = await CallApiUniversal_2(Data2);
          let eligible = false;
          if (resEligibility?.status === "success") {
            const parsed = JSON.parse(decryptDataforResponse(resEligibility.ApiData, splitValue[1]));
            eligible = parsed[0]?.result === 1;
            setEligibility(parsed[0]);
          }

          // Call 2 → Saved Mentor
          let savedMentorData = null;
          if (eligible) {
            const SavedMentorCheck = await CallApiUniversal_3(Data3)
            if (SavedMentorCheck?.status === "success") {
              const decrypted = decryptDataforResponse(SavedMentorCheck.ApiData, splitValue[1]);
              const parsed: Mentor[] = JSON.parse(decrypted).map((m: Mentor) => ({
                ...m,
                skills: normalizeSkills(m.skills),
              }));
              const mentorData = parsed[0] ?? null;

              savedMentorData = mentorData ?? null;
              setSavedMentor(savedMentorData);
              if (savedMentorData) {
                setAutoOpened(true);
                setOpenDialog(true);
              }
            }
          }
          // Mentor List
          if (eligible && !savedMentorData) {
            const getMentorTable = await CallApiUniversal(Data1)
            if (getMentorTable?.status === "success") {
              const decrypted = decryptDataforResponse(getMentorTable?.ApiData, splitValue[1]);
              const parsed: Mentor[] = JSON.parse(decrypted).map((m: Mentor) => ({
                ...m,
                skills: normalizeSkills(m.skills),
              }));
              setMentorTable(parsed);
            }
          }

        }

      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error during fetch");
      } finally {
        setLoading(false);
      }
    };
    if (session?.user?.token) {
      fetchData();
    }

  }, [session?.user?.token]);



  // 2nd
  useEffect(() => {
    if (savedMentor) {
      setOpenDialog(true);
    }
  }, [savedMentor]);

  useEffect(() => {
    const start = (page - 1) * rowPerPage;
    const end = start + rowPerPage;
    const sliced: any = mentorTable.slice(start, end);
    setVisibleMentors(sliced);
  }, [page, mentorTable]);

  function handlePageChange(event: any, value: any) {
    setPage(value);
  }


  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <AppLoader />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center" sx={{ mt: 3 }}>
        {error}
      </Typography>
    );
  }



  return (
    <Box sx={{ width: "100%", mt: 3 }}>


      {eligibility?.result !== 1 ? (
        // ❌ Not Eligible
        <Paper
          sx={{
            p: 3,
            textAlign: "center",
            borderRadius: 1,
            border: `1px solid ${theme.palette.error.main}`,
            backgroundColor: theme.palette.error.light + "22",
          }}
        >
          <Typography variant="h6" fontWeight="600">
            You are not eligible to view mentors.
          </Typography>
        </Paper>
      )
        : savedMentor ? (
          // ✅ Eligible with saved mentor
          <Dialog
            open={openDialog}
            onClose={() => {
              if (!autoOpened) setOpenDialog(false);
            }}
            BackdropProps={{
              sx: {
                backdropFilter: "blur(6px)",
                backgroundColor: "rgba(0, 0, 0, 0.3)",
              },
            }}
            fullWidth
            maxWidth="md"
          >
            <DialogTitle
              sx={{
                textAlign: "center",
                fontWeight: 700,
                borderBottom: "1px solid #ccc",
              }}
            >
              Selected Mentor
            </DialogTitle>

            <DialogContent dividers>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid size={{ xs: 12 }}>
                  <Typography>
                    <strong>Name:</strong> {savedMentor?.name || "N/A"}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Typography>
                    <strong>Company:</strong> {savedMentor?.company || "N/A"}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Typography>
                    <strong>Designation:</strong> {savedMentor?.designation || "N/A"}
                  </Typography>
                </Grid>

                <Grid
                  size={{ xs: 12 }}
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    gap: 1,
                    alignItems: { xs: "flex-start", sm: "center" },
                  }}
                >
                  <Typography sx={{ minWidth: "10px" }}>
                    <strong>Skills:</strong>
                  </Typography>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {renderSkillChips(savedMentor?.skills || [])}
                  </Box>
                </Grid>
              </Grid>
            </DialogContent>
          </Dialog>

        ) : isMobile ? (
          // 📱 Mobile Mentor List
          <Grid container spacing={2}>
            {mentorTable.map((mentor, idx) => (
              <Grid size={{ xs: 12 }} key={mentor.id}>
                <Card
                  elevation={selectedId === mentor.id ? 4 : 1}
                  sx={{
                    borderRadius: 2,
                    border: `1px solid ${selectedId === mentor.id
                      ? theme.palette.primary.main
                      : theme.palette.divider
                      }`,
                    backgroundColor:
                      selectedId === mentor.id
                        ? theme.palette.action.hover
                        : theme.palette.background.paper,
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <Checkbox
                        checked={selectedId === mentor.id}
                        onChange={() => handleSelect(mentor.id)}
                        sx={{ p: 0, mr: 1 }}
                      />
                      <Typography variant="subtitle1" fontWeight="bold">
                        Sr No: {idx + 1}
                      </Typography>
                    </Box>
                    <Divider sx={{ my: 1 }} />
                    <Typography>
                      <strong>Name:</strong> {mentor.name}
                    </Typography>
                    <Typography>
                      <strong>Company:</strong> {mentor.company}
                    </Typography>
                    <Typography>
                      <strong>Designation:</strong> {mentor.designation}
                    </Typography>
                    <Typography sx={{ mt: 1 }}>
                      <strong>Skills:</strong>
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                      {renderSkillChips(mentor.skills)}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          // 💻 Desktop Mentor Table
          <TableContainer
            component={Paper}
            sx={{
              backgroundColor: theme.palette.background.paper,
              borderRadius: 1,
              boxShadow: theme.shadows[2],
              // maxHeight: '400px'
            }}
          >
            <Table sx={{ minWidth: 900 }}>
              <TableHead>
                <TableRow>
                  <TableCell />
                  {["Sr No", "Name", "Company", "Designation", "Skills"].map(
                    (head, i) => (
                      <TableCell key={i} align="center">
                        <Typography variant="subtitle1" fontWeight="bold">
                          {head}
                        </Typography>
                      </TableCell>
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {visibleMentors.map((mentor, idx) => (
                  <TableRow
                    key={mentor.id}
                    hover
                    sx={{
                      backgroundColor:
                        selectedId === mentor.id
                          ? theme.palette.action.hover
                          : theme.palette.background.default,
                      transition: "background 0.3s",
                    }}
                  >
                    <TableCell align="center">
                      <Checkbox
                        checked={selectedId === mentor.id}
                        onChange={() => handleSelect(mentor.id)}
                      />
                    </TableCell>
                    <TableCell align="center">{idx + 1}</TableCell>
                    <TableCell align="center">{mentor.name}</TableCell>
                    <TableCell align="center">{mentor.company}</TableCell>
                    <TableCell align="center">{mentor.designation}</TableCell>
                    <TableCell >
                      <Box
                        sx={{
                          display: "flex",
                          flexWrap: "wrap",
                          justifyContent: "start",
                        }}
                      >
                        {renderSkillChips(mentor.skills)}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>

            </Table>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                mt: 3,
              }}
            >
              <Box
                sx={{
                  p: 1.5,
                  px: 3,
                  background: "#fff",
                }}
              >
                {/* update-05/12/25 */}
                <Pagination
                  count={Math.ceil(mentorTable.length / rowPerPage)}
                  page={page}
                  onChange={handlePageChange}
                  shape="rounded"
                  color="primary"
                  siblingCount={1}
                  boundaryCount={1}
                />
              </Box>
            </Box>
          </TableContainer>

        )}
    </Box>
  );
};

export default MentorTable;
