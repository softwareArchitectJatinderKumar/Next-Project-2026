"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControlLabel,
  Radio,
  RadioGroup,
  Select,
  MenuItem,
  Button,
  Checkbox,
  TextField,
  Grid,
  Divider,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { getUniversitiesByProgramAction } from "@/app/actions/Research/getUniversitiesByProgramAction";
import { PostProgramCollaborationAction } from "@/app/actions/Research/PostProgramCollaborationAction";
import { getScholarDetailsAction } from "@/app/actions/Research/getScholarDetailsAction";
import { GetScholarSupervisorAction } from "@/app/actions/Research/GetScholarSupervisorAction";
import { GetScholarCoSupervisorAction } from "@/app/actions/Research/GetScholarCoSupervisorAction";
import { GetExpertiseByUniversityIdAction } from "@/app/actions/Research/GetExpertiseByUniversityIdAction";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InputAdornment from "@mui/material/InputAdornment";

type University = {
  id: string;
  universityName: string;
};

type Expertise = {
  areaofExpertise: string;
};
 
type AddedRow = {
  universityName: string;
  areaOfExpertise: string;
  preference: number;
};

interface Scholar {
  nameofScholar: string;
  registrationNumber: string;
  programName: string;
  dateofAdmission: string;
}

interface Supervisor {
  nameofSupervisor: string | null;
  supervisorUID: string | null;
  supervisorEmailid: string | null;
  contactNo: string | null;
}

interface CoSupervisor {
  nameofCoSupervisor: string | null;
  coSupervisorUID: string | null;
}

interface FormValues {
  programType: string;
  selectedUniversity: string;
  selectedExpertise: string;
  selectedPreference: string;
  addedRows: AddedRow[];
  proposalFile: File | null;
  cvFile: File | null;
}

const ProgramforInternationalCollaboration = () => {
  const { data: session } = useSession();
  const [universities, setUniversities] = useState<University[]>([]);
  const [expertise, setExpertise] = useState<Expertise[]>([]);
  const [scholardetails, setScholardetails] = useState<Scholar[]>([]);
  const [supervisors, setSupervisors] = useState<Supervisor[]>([]);
  const [coSupervisors, setCoSupervisors] = useState<CoSupervisor[]>([]);
  const [visible, setVisible] = useState(false);
  const [ICSPvisible, setICSPvisible] = useState(false);
  const [IREPvisible, setIREPvisible] = useState(false);

  const formik = useFormik<FormValues>({
    initialValues: {
      programType: "",
      selectedUniversity: "",
      selectedExpertise: "",
      selectedPreference: "",
      addedRows: [],
      proposalFile: null,
      cvFile: null,
    },

    validationSchema: Yup.object({
      programType: Yup.string().required("Program type is required"),
      addedRows: Yup.array().min(1, "At least one university must be added"),
      proposalFile: Yup.mixed()
        .required("Proposal file is required")
        .test("fileSize", "File is too large", (value) => {
          const file = value as File;
          return !file || file.size <= 5242880;
        })
        .test("fileType", "Unsupported file type", (value) => {
          const file = value as File;
          return (
            !file ||
            [
              "application/pdf",
              "application/msword",
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            ].includes(file.type)
          );
        }),
      cvFile: Yup.mixed()
        .required("CV file is required")
        .test("fileSize", "File is too large", (value) => {
          const file = value as File;
          return !file || file.size <= 5242880;
        })
        .test("fileType", "Unsupported file type", (value) => {
          const file = value as File;
          return (
            !file ||
            [
              "application/pdf",
              "application/msword",
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            ].includes(file.type)
          );
        }),
    }),

    onSubmit: async (values) => {
      // Create FormData object
      const formData = new FormData();
      formData.append("ProgramType", values.programType);
      if (values.proposalFile) {
        formData.append("ProposalFile", values.proposalFile);
      }
      if (values.cvFile) {
        formData.append("CvFile", values.cvFile);
        formData.append("VId", "0");
      }
      formData.append("AddedRows", JSON.stringify(values.addedRows));

      try {
        const response = await PostProgramCollaborationAction(formData);
        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);
        } else {
          console.error("Error:", response?.message || "Failed to fetch data.");
        }
      } catch (err) {
        console.error("Error during submission:", err);
      }
    },
  });

  // Fetch scholar, supervisor and co-supervisor details on mount.
  useEffect(() => {
    GetScholarDetails();
    GetScholarSupervisorDetails();
    GetScholarCoSupervisorDetails();
  }, []);

  const GetScholarDetails = async () => {
    try {
      const response = await getScholarDetailsAction();
      if (response?.status === "success" && response.ApiData) {
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
        setScholardetails(parsedData);
      } else {
        setScholardetails([]);
      }
    } catch (error) {
      console.error("Error fetching scholar details:", error);
      setScholardetails([]);
    }
  };

  const GetScholarSupervisorDetails = async () => {
    try {
      const response = await GetScholarSupervisorAction();
      if (response?.status === "success" && response.ApiData) {
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
        setSupervisors(parsedData);
      } else {
        setSupervisors([]);
      }
    } catch (error) {
      console.error("Error fetching supervisor details:", error);
      setSupervisors([]);
    }
  };

  const GetScholarCoSupervisorDetails = async () => {
    try {
      const response = await GetScholarCoSupervisorAction();
      if (response?.status === "success" && response.ApiData) {
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
        setCoSupervisors(parsedData);
      } else {
        setCoSupervisors([]);
      }
    } catch (error) {
      console.error("Error fetching co-supervisor details:", error);
      setCoSupervisors([]);
    }
  };

  const handleProgramChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVisible(true);
    const programType = event.target.value;
    if (programType === "IREP") {
      setIREPvisible(true);
      setICSPvisible(false);
    } else {
      setICSPvisible(true);
      setIREPvisible(false);
    }
    formik.setFieldValue("programType", programType);

    const formfields = { Type: programType };
    getUniversitiesByProgramAction(formfields)
      .then((response) => {
        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);
          setUniversities(parsedData);
        } else {
          setUniversities([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching universities:", error);
        setUniversities([]);
      });
  };

  // Adds a new row to the table and updates Formik state.
  const handleAdd = () => {
    if (
      formik.values.selectedUniversity &&
      formik.values.selectedExpertise &&
      formik.values.selectedPreference
    ) {
      const newRow: AddedRow = {
        universityName: formik.values.selectedUniversity,
        areaOfExpertise: formik.values.selectedExpertise,
        preference: parseInt(formik.values.selectedPreference, 10),
      };
      formik.setFieldValue("addedRows", [...formik.values.addedRows, newRow]);
      formik.setFieldValue("selectedUniversity", "");
      formik.setFieldValue("selectedExpertise", "");
      formik.setFieldValue("selectedPreference", "");
    }
  };

  // Removes a row from the table by its index.
  const handleRemove = (index: number) => {
    const updatedRows = formik.values.addedRows.filter((_, i) => i !== index);
    formik.setFieldValue("addedRows", updatedRows);
  };

  // Custom file change handler to store the file in Formik state.
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0] || null;
    formik.setFieldValue(event.target.name, file);
  };

  const handleSelectedUniversity = (event: { target: { value: any } }) => {
    const selectedUniversityName = event.target.value;
    const selectedUniversity = universities.find(
      (uni) => uni.universityName === selectedUniversityName
    );

    formik.setFieldValue("selectedUniversity", selectedUniversityName);
    formik.setFieldValue(
      "selectedUniversityId",
      selectedUniversity ? selectedUniversity.id : ""
    );

    const formfields = {
      Id: selectedUniversity ? selectedUniversity.id : "",
    };

    GetExpertiseByUniversityIdAction(formfields)
      .then((response) => {
        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);
          setExpertise(parsedData);
        } else {
          setExpertise([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching expertise:", error);
        setExpertise([]);
      });
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 4 } }}>
      <Grid container spacing={3}>
        {/* Scholar Details Table */}
        <Grid size={{ xs: 12 }}>
          <Paper sx={{ p: 3, elevation: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: "#1976d2" }}>
              Scholar Details
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Scholar Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      VID
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Program Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Date of Admission
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {scholardetails.length > 0 ? (
                    scholardetails.map((scholar, index) => (
                      <TableRow key={index}>
                        <TableCell>{scholar.nameofScholar}</TableCell>
                        <TableCell>{scholar.registrationNumber}</TableCell>
                        <TableCell>{scholar.programName}</TableCell>
                        <TableCell>{scholar.dateofAdmission}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} align="center">
                        No data available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Supervisor Details Table */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: "#1976d2" }}>
              Supervisor Details
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Sup-Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Sup UID
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Sup EmailId
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Contact No
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {supervisors.length > 0 ? (
                    supervisors.map((supervisor, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          {supervisor.nameofSupervisor ?? "N/A"}
                        </TableCell>
                        <TableCell>
                          {supervisor.supervisorUID ?? "N/A"}
                        </TableCell>
                        <TableCell>
                          {supervisor.supervisorEmailid ?? "N/A"}
                        </TableCell>
                        <TableCell>{supervisor.contactNo ?? "N/A"}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} align="center">
                        No data available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Co-Supervisor Details Table */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: "#1976d2" }}>
              Co-Supervisor Details
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Co-Sup Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#f68220" }}>
                      Co-Sup UID/Affiliation
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {coSupervisors.length > 0 ? (
                    coSupervisors.map((coSupervisor, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          {coSupervisor.nameofCoSupervisor ?? "N/A"}
                        </TableCell>
                        <TableCell>
                          {coSupervisor.coSupervisorUID ?? "N/A"}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2} align="center">
                        No data available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Form Section */}
        <Grid size={{ xs: 12 }}>
          <Paper sx={{ p: 3 }}>
            <form onSubmit={formik.handleSubmit}>
              <Typography variant="h6" gutterBottom sx={{ color: "#1976d2" }}>
                Program Type
              </Typography>
              <RadioGroup
                row
                value={formik.values.programType}
                onChange={handleProgramChange}
              >
                <FormControlLabel
                  value="IREP"
                  control={<Radio />}
                  label="International Research Exchange Program (IREP)"
                />
                <FormControlLabel
                  value="ICSP"
                  control={<Radio />}
                  label="International Co-Supervision Program (ICSP)"
                />
              </RadioGroup>
              {formik.touched.programType && formik.errors.programType && (
                <Typography color="error">
                  {formik.errors.programType}
                </Typography>
              )}

              {visible && (
                <>
                  <Divider sx={{ my: 3 }} />
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ color: "#1976d2" }}
                  >
                    University Selection
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Select
                        displayEmpty
                        fullWidth
                        name="selectedUniversity"
                        value={formik.values.selectedUniversity}
                        onChange={handleSelectedUniversity}
                        sx={{ backgroundColor: "#fff" }}
                      >
                        <MenuItem value="">Select University</MenuItem>
                        {universities.map((uni) => (
                          <MenuItem key={uni.id} value={uni.universityName}>
                            {uni.universityName}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.selectedUniversity &&
                        formik.errors.selectedUniversity && (
                          <Typography color="error" variant="caption">
                            {formik.errors.selectedUniversity}
                          </Typography>
                        )}
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                      <Select
                        displayEmpty
                        fullWidth
                        name="selectedExpertise"
                        value={formik.values.selectedExpertise}
                        onChange={formik.handleChange}
                        sx={{ backgroundColor: "#fff" }}
                      >
                        <MenuItem value="">Please Select</MenuItem>
                        {expertise.map((ex) => (
                          <MenuItem
                            key={ex.areaofExpertise}
                            value={ex.areaofExpertise}
                          >
                            {ex.areaofExpertise}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.selectedExpertise &&
                        formik.errors.selectedExpertise && (
                          <Typography color="error" variant="caption">
                            {formik.errors.selectedExpertise}
                          </Typography>
                        )}
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                      <Select
                        displayEmpty
                        fullWidth
                        name="selectedPreference"
                        value={formik.values.selectedPreference}
                        onChange={formik.handleChange}
                        sx={{ backgroundColor: "#fff" }}
                      >
                        <MenuItem value="">Select Preference</MenuItem>
                        {[1, 2, 3, 4, 5].map((num) => (
                          <MenuItem key={num} value={num}>
                            {num}
                          </MenuItem>
                        ))}
                      </Select>
                      {formik.touched.selectedPreference &&
                        formik.errors.selectedPreference && (
                          <Typography color="error" variant="caption">
                            {formik.errors.selectedPreference}
                          </Typography>
                        )}
                    </Grid>
                  </Grid>
                  <Box sx={{ mt: 2, textAlign: "right" }}>
                    <Button
                      variant="contained"
                      color="warning"
                      onClick={handleAdd}
                    >
                      Add
                    </Button>
                  </Box>
                  {formik.touched.addedRows && formik.errors.addedRows && (
                    <Typography color="error" sx={{ mt: 1 }}>
                      {Array.isArray(formik.errors.addedRows)
                        ? formik.errors.addedRows.join(", ")
                        : formik.errors.addedRows}
                    </Typography>
                  )}
                </>
              )}

              {formik.values.addedRows.length > 0 && (
                <>
                  <Divider sx={{ my: 3 }} />
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ color: "#1976d2" }}
                  >
                    Added Universities
                  </Typography>
                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>University Name</TableCell>
                          <TableCell>Area of Expertise</TableCell>
                          <TableCell>Preference</TableCell>
                          <TableCell>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {formik.values.addedRows.map((row, index) => (
                          <TableRow key={index}>
                            <TableCell>{row.universityName}</TableCell>
                            <TableCell>{row.areaOfExpertise}</TableCell>
                            <TableCell>{row.preference}</TableCell>
                            <TableCell>
                              <Button
                                variant="contained"
                                color="error"
                                onClick={() => handleRemove(index)}
                              >
                                Remove
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}

              <Divider sx={{ my: 3 }} />

              {/* File Upload Section */}
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <Box
                    sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}
                  >
                    <Button
                      component="a"
                      href="/Static Information/AnnexuresforProgramCollaboration.docx"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      color="primary"
                      startIcon={<DownloadIcon />}
                    />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ color: "#1976d2" }}
                  >
                    Upload Proposal (Containing annexure 1)
                  </Typography>
                  <TextField
                    type="file"
                    name="proposalFile"
                    fullWidth
                    onChange={handleFileChange}
                    inputProps={{ accept: ".pdf,.doc,.docx,.rar,.zip" }}
                    variant="outlined"
                    InputLabelProps={{ shrink: true }} // ensures the label stays above
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CloudUploadIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    error={Boolean(
                      formik.touched.proposalFile && formik.errors.proposalFile
                    )}
                    helperText={
                      formik.touched.proposalFile && formik.errors.proposalFile
                    }
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  {/* <Typography variant="h6" gutterBottom sx={{ color: "#1976d2" }}>
                    Upload CV
                  </Typography>
                  <TextField
                    type="file"
                    name="cvFile"
                    fullWidth
                    onChange={handleFileChange}
                    inputProps={{ accept: ".pdf,.doc,.docx,.rar,.zip" }}
                    variant="outlined"
                  />
                  {formik.touched.cvFile && formik.errors.cvFile && (
                    <Typography color="error" variant="caption">
                      {formik.errors.cvFile}
                    </Typography>
                  )} */}

                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ color: "#1976d2" }}
                  >
                    Upload CV
                  </Typography>

                  <TextField
                    type="file"
                    name="cvFile"
                    fullWidth
                    variant="outlined"
                    onChange={handleFileChange}
                    inputProps={{ accept: ".pdf,.doc,.docx,.rar,.zip" }}
                    InputLabelProps={{ shrink: true }} // ensures the label stays above
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CloudUploadIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    error={Boolean(
                      formik.touched.cvFile && formik.errors.cvFile
                    )}
                    helperText={formik.touched.cvFile && formik.errors.cvFile}
                  />
                </Grid>
              </Grid>

              {/* Agreement Checkbox */}
              {ICSPvisible && (
                <>
                  <Divider sx={{ my: 3 }} />
                  <Paper sx={{ p: 2, backgroundColor: "#e3f2fd" }}>
                    <Grid container alignItems="center">
                      <Grid size="auto">
                        <Checkbox required />
                      </Grid>
                      <Grid size="auto">
                        <Typography variant="body1">
                          I hereby confirm:
                        </Typography>
                        <Typography variant="body2">
                          1. I have received consent from my supervisor to
                          submit this proposal and participate in the ICSP.
                        </Typography>
                        <Typography variant="body2">
                          2. If I get shortlisted in interview, I will not
                          withdraw from the ICSP under any circumstances. In
                          case I withdraw from ICSP, I will be marked "Not
                          Recommended" for one ETP.
                        </Typography>
                        <Typography variant="body2">
                          3. I have a valid passport which is not expiring until
                          one year from the date of registration for IREP.
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </>
              )}
              {IREPvisible && (
                <>
                  <Divider sx={{ my: 3 }} />
                  <Paper sx={{ p: 2, backgroundColor: "#e3f2fd" }}>
                    <Grid container alignItems="center">
                      <Grid size="auto">
                        <Checkbox required />
                      </Grid>
                      <Grid size="auto">
                        <Typography variant="body1">
                          I hereby confirm:
                        </Typography>
                        <Typography variant="body2">
                          1. I have received consent from my supervisor to
                          submit this proposal and participate in the IREP.
                        </Typography>
                        <Typography variant="body2">
                          2. If I get shortlisted in interview, I will not
                          withdraw from the IREP under any circumstances. In
                          case I withdraw from IREP, I will be marked "Not
                          Recommended" for one ETP.
                        </Typography>
                        <Typography variant="body2">
                          3. I have a valid passport which is not expiring until
                          one year from the date of registration for IREP.
                        </Typography>
                        <Typography variant="body2">
                          4. I will manage the Travel, Accommodation, living
                          expenses and Fee (if any) required for the IREP on my
                          own.
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </>
              )}

              <Box sx={{ mt: 3, textAlign: "right" }}>
                <Button variant="contained" color="warning" type="submit">
                  Submit
                </Button>
              </Box>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProgramforInternationalCollaboration;
