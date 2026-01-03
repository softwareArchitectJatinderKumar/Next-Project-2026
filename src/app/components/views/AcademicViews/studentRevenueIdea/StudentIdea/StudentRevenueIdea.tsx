"use client";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  TableCell,
  TextField,
  Typography,
} from "@mui/material";
import * as Yup from "yup";
import CardContainer from "../../Templates/CardContainer";
import { IconClipboardCheck, IconNotes } from "@tabler/icons-react";
import {  useEffect,  useState } from "react";
import {
  CategoryInterface,
  FacultyInterface,
  SaveRevenuInterface,
  StudentRevenueIdeaInterface,
  TeamMember,
  Member,
  RecomandationStatusInterface,
} from "@/app/api/interfaces/academicaffair/studentRevenueIdea/interfaces";
import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
import { useFormik } from "formik";
import RevenueTabel from "./RevenuTable";
import TeamMemberForm from "./TeammemberForm";
import {
  getRevenuSavedIdea,
  getTypeofIdea,
  getMentorDetails,
  deleteSavedSubmit,
  GetTeamMember,
  finalSubmission,
  SaveRevnueIdea,
  UpdateRevnueIdea,
  getTeamberWithId,
  getSubmittedRevenuIdea,
} from "@/app/actions/academicActions/studentRevenueIdea";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import eventBus from "@/utils/globalEvent/eventBus";
import ConfirmationDialog from "../../Templates/ConfirmationDialog";
import React from "react";
import CustomTableComponent from "../../Templates/CustomTableComponent";

import CustomCollapsibleList from "../../Templates/CustomCollapsibleList";
import { Column } from "@/app/api/interfaces/academicaffair/interfaces";
const initialRevenue: SaveRevenuInterface = {
  Id: null,
  Contact: null,
  Email: null,
  Nature: null,
  Mode: null,
  XmlData: null,
  Source: null,
  Idea: null,
  ExpectedRevenue: null,
  Timeline: null,
  MentorDetails: null,
  ExternalAgency: null,
  Process: null,
  TeamMember: null,
  InstaId: null,
};

const StudentRevenueIdea = () => {
  const { data: session } = useSession();

  const [category, setCategory] = useState<CategoryInterface[]>([]);
  const [faculty, setFaculty] = useState<FacultyInterface | null>(null);
  const [Teammember, setTeammember] = useState<Member[]>([]);
  const [deletevid, setDeleteVid] = useState<string | null>(null);
  const [isEditingRevenue, setIsEditingRevenue] = useState(false);
  const [submitData, setSubmitData] = useState<StudentRevenueIdeaInterface[]>(
    []
  );
  const [FinalSubmitedData, setFinalSubmitedData] = useState<
    RecomandationStatusInterface[]
  >([]);
  const [tableRefreshKey, setTableRefreshKey] = useState(0);
  const [saveRevnue, setsaveRevnue] =
    useState<SaveRevenuInterface>(initialRevenue);
  const [confirmation, setConfirmation] = React.useState<boolean>(false);
  const [selectedItem, setSelectedItem] =
    useState<StudentRevenueIdeaInterface | null>(null);
  const formik = useFormik({
    initialValues: {
      Id: null,
      Contact: "",
      Email: "",
      InstaId: "",
      Nature: "",
      Mode: "",
      Process: "",
      action: "individual",
      employeeCode: "",
      ExternalAgency: "",
      ExpectedRevenue: "",
      Idea: "",
      teamMemberVID: "",
      teamMemberDescription: "",
    },
    validationSchema: Yup.object({
      Contact: Yup.string()
        .matches(/^[0-9]{10}$/, "Must be a valid 10 digit number")
        .required("Contact number is required"),
      Email: Yup.string()
        .email("Must be a valid email address")
        .required("Email is required"),
      InstaId: Yup.string(),
      Nature: Yup.string().required("Category is required"),
      Mode: Yup.string()
        .oneOf(["studentdriven", "schooldriven"])
        .required("Mode is required"),
      Process: Yup.string()
        .oneOf(["proposed", "ongoing"])
        .required("Process is required"),
      action: Yup.string().oneOf(["individual", "partnership"]),
      employeeCode: Yup.string().nullable(),
      ExternalAgency: Yup.string().when("Process", {
        is: (Process: string) => Process === "ongoing",
        then: (schema) => schema.required("Agency name is required"),
        otherwise: (schema) => schema.nullable(),
      }),
      ExpectedRevenue: Yup.string().when("Process", {
        is: (Process: string) => Process === "ongoing",
        then: (schema) =>
          schema
            .required("Revenue is required")
            .matches(/^\d+$/, "Revenue must be a number"),
        otherwise: (schema) => schema.nullable(),
      }),
      teamMemberVID: Yup.string().when(["Process", "action"], {
        is: (Process: string, action: string) =>
          Process === "ongoing" && action === "partnership",
        then: (schema) =>
          schema.test(
            "team-member-check",
            "At least 1 Team Member is required",
            function () {
              return Teammember.length > 0;
            }
          ),
        otherwise: (schema) => schema.nullable(),
      }),
      teamMemberDescription: Yup.string().when(["Process", "action"], {
        is: (Process: string, action: string) =>
          Process === "ongoing" && action === "partnership",
        then: (schema) =>
          schema.test(
            "team-member-description-check",
            "Team Member Description is required",
            function () {
              return Teammember.length > 0;
            }
          ),
        otherwise: (schema) => schema.nullable(),
      }),
      Idea: Yup.string()
        .required("Description required")
        .min(500, "Description must be at least 500 characters"),
    }),
    validateOnMount: true,
    onSubmit: async (values, { resetForm }) => {
      try {
        if (isEditingRevenue) {
          if (!values.Id) {
            return;
          }
          await updateRevenueIdea(values);
        } else {
          await submitNewRevenueIdea(values);
        }
        resetForm();
      } catch (error) {
        console.error("Error submitting revenue idea:", error);
      }
    },
  });

  const resetFormFields = () => {
    formik.resetForm();
    setFaculty(null);
    setTeammember([]);
    setIsEditingRevenue(false);
    setsaveRevnue(initialRevenue);
  };

  useEffect(() => {
    if (formik.values.Process === "proposed") {
      formik.setValues(
        {
          ...formik.values,
          action: "individual",
          employeeCode: "",
          ExternalAgency: "",
          ExpectedRevenue: "",
          teamMemberVID: "",
          teamMemberDescription: "",
        },
        false
      );
      setTeammember([]);
      setFaculty(null);
    }
  }, [formik.values.Process]);
  useEffect(() => {
    if (formik.values.action === "individual") {
      setTeammember([]);
      formik.setFieldValue("teamMemberVID", "", false);
      formik.setFieldValue("teamMemberDescription", "", false);
    }
  }, [formik.values.action]);

  const parseTeamMembersFromXML = (xmlData: string | null): Member[] => {
    if (!xmlData) return [];
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlData, "text/xml");
      const tables = xmlDoc.getElementsByTagName("Table1");
      const members: Member[] = [];
      for (let i = 0; i < tables.length; i++) {
        const table = tables[i];
        members.push({
          regNo: table.getElementsByTagName("team")[0]?.textContent || "",
          name: table.getElementsByTagName("studentName")[0]?.textContent || "",
          description:
            table.getElementsByTagName("memberWorking")[0]?.textContent || "",
        });
      }
      return members;
    } catch (error) {
      console.error("Error parsing XML:", error);
      return [];
    }
  };
  useEffect(() => {
    if (deletevid !== null) {
      setTeammember((prev) =>
        prev.filter((member) => member.regNo !== deletevid)
      );
      setDeleteVid(null);
    }
  }, [deletevid]);

  // ********************************submit New Revenue Idea******************************
  const submitNewRevenueIdea = async (values: any) => {
    const teamMembersXML =
      values.action === "partnership"
        ? convertTeamMembersToXML(Teammember)
        : null;
    const payload = {
      Contact: values.Contact || null,
      Email: values.Email || null,
      InstaId: values.InstaId || null,
      Nature: values.Nature || null,
      Mode: values.Mode || null,
      Process: values.Process === "proposed" ? 0 : 1,
      Source: values.Source || null,
      Idea: values.Idea || null,
      ExpectedRevenue: values.ExpectedRevenue || null,
      Timeline: null,
      MentorDetails: faculty?.mentorDetails || null,
      ExternalAgency: values.ExternalAgency || null,
      XmlData: teamMembersXML,
      TeamMember: Teammember.length > 0 ? Teammember.length : null,
    };
    const response = await SaveRevnueIdea(payload);
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setsaveRevnue({
      ...initialRevenue,
      ...parsedData,
      Id: parsedData.Id ? Number(parsedData.Id) : null,
    });
    await getData();
    resetFormFields();
  };

  // ********************************update Revenue Idea******************************
  const updateRevenueIdea = async (values: any) => {
    const teamMembersXML =
      values.action === "partnership"
        ? convertTeamMembersToXML(Teammember)
        : null;
    const payload = {
      Id: Number(values.Id),
      Contact: values.Contact || null,
      Email: values.Email || null,
      InstaId: values.InstaId || null,
      Nature: values.Nature || null,
      Mode: values.Mode || null,
      Process: values.Process === "proposed" ? 0 : 1,
      Source: values.Source || null,
      Idea: values.Idea || null,
      ExpectedRevenue: values.ExpectedRevenue
        ? String(values.ExpectedRevenue)
        : null,
      Timeline: null,
      MentorDetails: faculty?.mentorDetails || null,
      ExternalAgency: values.ExternalAgency || null,
      XmlData: teamMembersXML,
      TeamMember: Teammember.length > 0 ? Teammember.length : null,
    };
    const response = await UpdateRevnueIdea(payload);
    if (response.status === "error") {
      return;
    }
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    const updatedData = Array.isArray(parsedData) ? parsedData[0] : parsedData;
    // Update submitData in table
    setSubmitData((prev) =>
      prev.map((item) =>
        item.id === updatedData.Id
          ? {
              ...item,
              contact: Number(updatedData.Contact) || item.contact,
              email: updatedData.Email || item.email,
              socialMediaId: updatedData.InstaId || item.socialMediaId,
              natureOfIdea: updatedData.Nature || item.natureOfIdea,
              mode: updatedData.Mode || item.mode,
              process:
                updatedData.process === 1 ||
                updatedData.process === "1" ||
                updatedData.process?.toLowerCase() === "proposed"
                  ? "proposed"
                  : "ongoing",
              ideaDetails: updatedData.Idea || item.ideaDetails,
              expectedRevenueMilestones:
                updatedData.ExpectedRevenue || item.expectedRevenueMilestones,
              mentorDetails: updatedData.MentorDetails || item.mentorDetails,
              externalAgency: updatedData.ExternalAgency || item.externalAgency,
              teamMembers: teamMembersXML
                ? parseTeamMembersFromXML(updatedData.XmlData)
                : item.teamMembers,
            }
          : item
      )
    );
    setsaveRevnue({
      ...initialRevenue,
      ...updatedData,
      Id: updatedData.Id ? Number(updatedData.Id) : null,
    });
    await getData();
    setTableRefreshKey((prev) => prev + 1);
    resetFormFields();
  };

  // ********************************Handel Cancel Revenu edits******************************
  const handleCancelRevenueEdit = () => {
    resetFormFields();
  };

  // ********************************Handel Edit Revenu ************************************
  const handleRevenueEdit = async (item: any) => {
    const normalizedProcess = item.process === "0" ? "proposed" : "ongoing";
    setIsEditingRevenue(true);
    formik.setValues({
      Id: item.id,
      Contact: item.contact || "",
      Email: item.email || "",
      InstaId: item.socialMediaId || "",
      Nature: item.natureOfIdea || "",
      Mode: item.mode || "",
      Process: normalizedProcess,
      action: item.teamMember > 0 ? "partnership" : "individual",
      employeeCode: item.mentorDetails?.split(" :: ")[0] || "",
      ExternalAgency: item.externalAgency || "",
      ExpectedRevenue: item.expectedRevenueMilestones || "",
      Idea: item.ideaDetails || "",
      teamMemberVID: "",
      teamMemberDescription: "",
    });

    setsaveRevnue((prev) => ({ ...prev, Id: item.id }));
    // Clear existing team members first
    setTeammember([]);
    if (item.id) {
      try {
        const response = await getTeamberWithId({ id: item.id });
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData: TeamMember[] = JSON.parse(decryptedData);
        const mappedMembers: Member[] = parsedData.map((m) => ({
          regNo: m.team.toString(),
          name: m.studentName,
          description: m.memberWorking,
        }));
        setTeammember(mappedMembers);
      } catch (error) {
        console.error("Error fetching team members:", error);
      }
    }
    setIsEditingRevenue(true);
  };

  // ********************************Get Submied Data***************************************
  const getData = async () => {
    const response = await getRevenuSavedIdea();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setSubmitData(Array.isArray(parsedData) ? parsedData : []);
  };
  useEffect(() => {
    if (session) getData();
  }, [session]);

  // ********************************Get Idea Category***************************************
  const getIdea = async () => {
    const response = await getTypeofIdea();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setCategory(parsedData);

    
  };
  useEffect(() => {
    if (session) getIdea();
  }, [session]);

  // ********************************Get mentor Details***************************************
  useEffect(() => {
    if (!session?.user?.token) return;
    const empCode = formik.values.employeeCode;
    if (!empCode || empCode.length <= 3) {
      setFaculty(null);
      return;
    }
   
    const getMentor = async () => {
      const response = await getMentorDetails({ id:formik.values.employeeCode});
      const splitValue = String(session?.user.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(
        response.ApiData,
        splitValue[1]
      );
      const parsedData = JSON.parse(decryptedData);
      if (Array.isArray(parsedData) && parsedData.length > 0) {
        setFaculty(parsedData[0]);
      } else {
        setFaculty(null);
      }
    };
    getMentor();
  }, [formik.values.employeeCode, session?.user?.token]);


  
  useEffect(() => {
    if (formik.values.Process === "ongoing") {
      formik.validateField("employeeCode");
    }
  }, [faculty]);

  // ********************************Get  Teamber With Id**************************************
  const FetchTeamMemberWithId = async (team: string) => {
    const response = await GetTeamMember({ Regno: team.trim() });
    const splitValue = String(session?.user.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    return parsedData[0] || null;
  };

  const convertTeamMembersToXML = (teamMembers: Member[]) => {
    let xml = "<NewDataSet>";
    teamMembers.forEach((member, idx) => {
      const sr = idx + 1;
      xml += `
        <Table1>
          <Team>${member.regNo}</Team>
          <SrNo>${sr}</SrNo>
          <Name>${member.name}</Name>
          <MemberWorking>${member.description}</MemberWorking>
        </Table1>`;
    });
    xml += "</NewDataSet>";
    return xml;
  };

  // ********************************Final Submit Row******************************************
  const finalSubmitRow = async (item: StudentRevenueIdeaInterface) => {
    setSubmitData((prev) =>
      prev.map((row) =>
        row.id === item.id ? { ...row, finalSubmitted: true } : row
      )
    );
    setTableRefreshKey((prev) => prev + 1);
    const xmlData = convertFinalSubmissionToXML(item);
    const response = await finalSubmission({ xmlData });
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setSubmitData(parsedData)
    await getData();
    setTableRefreshKey((prev) => prev + 1);
  };

  // ****************************convert Final Submission team meber To XML *******************
  const convertFinalSubmissionToXML = (item: StudentRevenueIdeaInterface) => {
    return `<NewDataSet>
      <Table1>
        <Id>${item.id}</Id>
      </Table1>
    </NewDataSet>`;
  };

  // ****************************Delet Submit Row Data *****************************************
  const deletesubmitData = async (deleteid: number) => {
    const response = await deleteSavedSubmit({ deleteid });
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    if (
      Array.isArray(parsedData) &&
      parsedData[0]?.includes("Succesfully Deleted")
    ) {
      await getData();
      setTableRefreshKey((prev) => prev + 1);
    }
  };

  // ****************************  Fianl Submit Button Submit Final Submission ******************
  const finalDataSubmission = async () => {
    const response = await getSubmittedRevenuIdea();
    const splitValue = String(session?.user.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setFinalSubmitedData(Array.isArray(parsedData) ? parsedData : []);
    eventBus.emit("finalDataUpdated", parsedData);
    await getData();
    setTableRefreshKey((prev) => prev + 1);
  };
  useEffect(() => {
    if (session) finalDataSubmission();
  }, [session]);

  const columnstoShow: Column[] = [
    { name: "natureOfIdea",  width: "20%" },
    { name: "mode", width: "20%" },
    { name: "process1", title:"process", width: "15%" },
    {
      name: "Edit",
      width: "10%",
      contentType: "button",
      ButtonForRow: {
        label: "Edit",
        onClick: (item: any) => handleRevenueEdit(item),
      },
    },
    {
      name: "Remove",
      width: "10%",
      contentType: "button",
      ButtonForRow: {
        label: "Remove",
        onClick: (item: any) => deletesubmitData(item.id),
      },
    },
    {
      name: "Final Submission",
      width: "20%",
      contentType: "button",
      ButtonForRow: {
        label: "Final Submission",
        onClick: (item: StudentRevenueIdeaInterface) => {
          setConfirmation(true);
          setSelectedItem(item);
          resetFormFields();
        },
      },
    },
    {
    name: "View",
    width: "10%",
    contentType: "expand", 
    ButtonForRow: {
      label: "View",
      onClick: function (item: any): void {
        throw new Error("Function not implemented.");
      }
    }
  },
    
  ];
  return (
    <>
      <br />
      <Box sx={{ width: "100%" }}>
        <CustomCollapsibleList
          timeout={30000}
          showIndex
          listItems={[
            {
              headingClosed: "Note: (Click to view)",
              headingOpen: "Note",
              headingIcon: <IconNotes />,
              text: [
                "Academic benefit would be extended only on term wise review of revenue generated and after submitting the tangible of revenue generation.",
                "School driven : idea proposed and student is following the idea.",
                "Student driven : idea proposed by student itself.",
              ],
            },
          ]}
        />
      </Box>
      <CardContainer>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
              <Typography mb={1}>Contact Number:</Typography>
              <TextField
                fullWidth
                name="Contact"
                value={formik.values.Contact}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^\d*$/.test(val)) {
                    formik.handleChange(e);
                  }
                }}
                error={formik.touched.Contact && Boolean(formik.errors.Contact)}
                helperText={formik.touched.Contact && formik.errors.Contact}
              />
            </Grid>
            <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
              <Typography mb={1}>Email Id:</Typography>
              <TextField
                fullWidth
                name="Email"
                value={formik.values.Email}
                onChange={formik.handleChange}
                error={formik.touched.Email && Boolean(formik.errors.Email)}
                helperText={formik.touched.Email && formik.errors.Email}
              />
            </Grid>
            <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
              <Typography mb={1}>Instagram/Linkedin Id:</Typography>
              <TextField
                fullWidth
                name="InstaId"
                value={formik.values.InstaId}
                onChange={formik.handleChange}
                error={formik.touched.InstaId && Boolean(formik.errors.InstaId)}
                helperText={formik.touched.InstaId && formik.errors.InstaId}
              />
            </Grid>
            <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
              <Typography mb={1}>Model Category:</Typography>
              <FormControl
                fullWidth
                size="small"
                error={formik.touched.Nature && Boolean(formik.errors.Nature)}
              >
                <Select
                  name="Nature"
                  value={formik.values.Nature}
                  onChange={formik.handleChange}
                >
                  {category.map((item, index) => (
                    <MenuItem key={index} value={item.ideaType}>
                      {item.ideaType}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.Nature && formik.errors.Nature && (
                  <FormHelperText>{formik.errors.Nature}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
              <Typography mb={1}>Mode:</Typography>
              <FormControl
                component="fieldset"
                error={formik.touched.Mode && Boolean(formik.errors.Mode)}
              >
                <RadioGroup
                  row
                  name="Mode"
                  value={formik.values.Mode}
                  onChange={formik.handleChange}
                >
                  <FormControlLabel
                    value="studentdriven"
                    control={<Radio />}
                    label="Student Driven"
                  />
                  <FormControlLabel
                    value="schooldriven"
                    control={<Radio />}
                    label="School Driven"
                  />
                </RadioGroup>
                {formik.touched.Mode && formik.errors.Mode && (
                  <FormHelperText>{formik.errors.Mode}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
              <Typography mb={1}>Process:</Typography>
              <FormControl
                component="fieldset"
                error={formik.touched.Process && Boolean(formik.errors.Process)}
              >
                <RadioGroup
                  row
                  name="Process"
                  value={formik.values.Process}
                  onChange={formik.handleChange}
                >
                  <FormControlLabel
                    value="proposed"
                    control={<Radio />}
                    label="Proposed"
                  />
                  <FormControlLabel
                    value="ongoing"
                    control={<Radio />}
                    label="Ongoing"
                  />
                </RadioGroup>
                {formik.touched.Process && formik.errors.Process && (
                  <FormHelperText>{formik.errors.Process}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            {formik.values.Process === "ongoing" && (
              <Grid size={12}>
                <Grid size={{ lg: 6, sm: 12, xs: 12, md: 6 }}>
                  <Typography mb={1}>Action:</Typography>
                  <RadioGroup
                    row
                    name="action"
                    value={formik.values.action}
                    onChange={formik.handleChange}
                  >
                    <FormControlLabel
                      value="individual"
                      control={<Radio />}
                      label="Individual"
                    />
                    <FormControlLabel
                      value="partnership"
                      control={<Radio />}
                      label="Partnership"
                    />
                  </RadioGroup>
                </Grid>

                <CardContainer>
                  <Grid container spacing={3}>
                    <Grid size={{ sm: 12, md: 6 }}>
                      <Typography mb={1}>
                        Faculty Members Details (employeeCode):
                      </Typography>
                      <TextField
                        fullWidth
                        name="employeeCode"
                        value={formik.values.employeeCode}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (/^\d*$/.test(val)) {
                            formik.handleChange(e);
                          }
                        }}
                        error={
                          formik.touched.employeeCode &&
                          Boolean(formik.errors.employeeCode)
                        }
                        helperText={
                          formik.touched.employeeCode &&
                          formik.errors.employeeCode
                        }
                      />
                    </Grid>
                    <Grid size={{ sm: 12, md: 6 }}>
                      <Typography mb={1}>Faculty Members Details:</Typography>
                      {faculty ? (
                        <Stack
                          direction="row"
                          spacing={5}
                          justifyContent="start"
                        >
                          <Typography mb={1}>
                            UID/NAME: {faculty.mentorDetails}
                          </Typography>
                        </Stack>
                      ) : (
                        formik.values.employeeCode && (
                          <Typography color="error">
                            No faculty found
                          </Typography>
                        )
                      )}
                    </Grid>
                    <Grid size={{ lg: 6, sm: 12, xs: 12, md: 6 }}>
                      <Typography mb={1}>Name Of External Agency:</Typography>
                      <TextField
                        fullWidth
                        name="ExternalAgency"
                        value={formik.values.ExternalAgency}
                        onChange={formik.handleChange}
                        error={
                          formik.touched.ExternalAgency &&
                          Boolean(formik.errors.ExternalAgency)
                        }
                        helperText={
                          formik.touched.ExternalAgency &&
                          formik.errors.ExternalAgency
                        }
                      />
                    </Grid>
                    <Grid size={{ lg: 6, sm: 12, xs: 12, md: 6 }}>
                      <Typography mb={1}>
                        Target Revenue in Current Term:
                      </Typography>
                      <TextField
                        fullWidth
                        name="ExpectedRevenue"
                        value={formik.values.ExpectedRevenue}
                        onChange={formik.handleChange}
                        error={
                          formik.touched.ExpectedRevenue &&
                          Boolean(formik.errors.ExpectedRevenue)
                        }
                        helperText={
                          formik.touched.ExpectedRevenue &&
                          formik.errors.ExpectedRevenue
                        }
                      />
                    </Grid>
                    {formik.values.action === "partnership" && (
                      <Grid size={12}>
                        <TeamMemberForm
                          formik={formik}
                          handleFetch={FetchTeamMemberWithId}
                          setDeleteVid={setDeleteVid}
                          setTeammember={setTeammember}
                          Teammember={Teammember}
                        />
                      </Grid>
                    )}
                  </Grid>
                </CardContainer>
              </Grid>
            )}
            <Grid size={12}>
              <Typography mb={1}>
                Brief Description of Idea Proposal:
              </Typography>
              <CustomTextField
                id="bl-message"
                multiline
                fullWidth
                name="Idea"
                value={formik.values.Idea}
                onChange={formik.handleChange}
             error={formik.touched.Idea && Boolean(formik.errors.Idea)}
helperText={
  formik.touched.Idea && formik.errors.Idea
    ? `${formik.errors.Idea} — ${500 - formik.values.Idea.length} characters remaining`
    : `${formik.values.Idea.length}/500 characters`
}
              />
            </Grid>
            <Grid size={12}>
              <Button
                type="submit"
                disabled={formik.isSubmitting}
                variant="contained"
              >
                {" "}
                {formik.isSubmitting
                  ? "Submitting..."
                  : isEditingRevenue
                  ? "Update"
                  : "Submit"}
              </Button>
              {isEditingRevenue && (
                <Button
                  type="button"
                  variant="outlined"
                  sx={{ ml: 2 }}
                  onClick={handleCancelRevenueEdit}
                >
                  Cancel
                </Button>
              )}
            </Grid>
          </Grid>
        </form>
      </CardContainer>
      <br />
      {submitData.length > 0 && (
        <CustomTableComponent
          key={`${tableRefreshKey}-${JSON.stringify(submitData)}`}
          tileViewLimit={"956px"}
          RowExpandComponent={RevenueTabel}
          columns={columnstoShow}
          data={[...submitData]}
        />
      )}
      <ConfirmationDialog
        icon={<IconClipboardCheck width={30} />}
        open={confirmation}
        title="Final Submission Confirmation"
        context="Are you sure you want to submit this data? This action cannot be undone."
        decide={async (confirmed) => {
          if (confirmed && selectedItem) {
            await finalSubmitRow(selectedItem);
            await finalDataSubmission();
          }
          setConfirmation(false);
        }}
      />
    </>
  );
};
export default StudentRevenueIdea;
