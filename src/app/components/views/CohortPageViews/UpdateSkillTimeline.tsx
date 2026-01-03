"use client";
import React from "react";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { decryptDataforResponse, encryptData, } from "@/app/api/services/auth/Encrptdecrpt";
import { useEffect, useState, useRef } from "react";
import { Box } from "@mui/material";
import { Button } from "@mui/material";
import { Grid } from "@mui/material";
import { SelectChangeEvent } from "@mui/material";
import { Typography } from "@mui/material";
import { FormDateField, FormDropdown, getDateRangeValidationSchema } from "../../shared/CohortForm";
import { useSession } from "next-auth/react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { getupdatetimelineAction } from "@/app/actions/cohortAction/SelectCohortAction/getupdatetimelineAction";
interface updateTimelineSProps {
  cohortSkill?: any;
  onClose: () => void;
  skillSource: any;
  setReload: React.Dispatch<React.SetStateAction<boolean>>; // Add setReload
}
const UpdateSkillTimeline: React.FC<updateTimelineSProps> = ({
  cohortSkill,
  onClose,
  skillSource,
  setReload,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const isDataFetched = useRef(false);
  const { data: session } = useSession();
  const [saveTimeLine, setSaveTimeline] = useState<string[]>([]);
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: { registerationNumber: number }[];
  };

  const baseSchema = Yup.object({
    proficiency: Yup.string().required("Proficiency is required"),
  });

  const validationSchema = baseSchema.concat(getDateRangeValidationSchema());
  const formik = useFormik({
    initialValues: {
      proficiency: "",
      startDate: "",
      endDate: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      await handleSubmit(values);
    },
  });
  const proficiencyOptions = [
    { value: "Beginner", label: "Beginner" },
    { value: "Intermediate", label: "Intermediate" },
    { value: "Advanced", label: "Advanced" },
  ];
  const handleSubmit = async (values: typeof formik.values) => {
    if (!session?.user?.token) {
      throw new Error("Session or token is missing");
    }
    else {
      try {
        setLoading(true);
        if (!skillSource || !cohortSkill) {
          setError("Selected cohort or skill not found");
          return;
        }
        const formData = {
          routeKey: "cohort.SaveTimeline",
          method: "Post",
          body: {
            SkillSourceId: skillSource.id, // Matched skill ID
            StartDate: values.startDate ? formatDate(values.startDate) : "",
            EndDate: values.startDate ? formatDate(values.endDate) : "",
            RegNo: profilee?.profileData[0]?.registerationNumber.toString(),
            CurrProf: values.proficiency,
          },
          IsFormData: false,
          IsQueryString: false,
        };
        const splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formData);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getupdatetimelineAction(Data);
        if (response.status === "success") {
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setSaveTimeline(parsedData);
          setReload((prev) => !prev);
          onClose();
        } else {
          setError(response.message || "Failed to add skill source");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
      }
    }

  };
  const formatDate2 = (dateString: string) => {
    if (!dateString) return "";
    const [datePart] = dateString.split(" ");
    const [month, day, year] = datePart.split("/");
    return `${year}-${month}-${day}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const [datePart] = dateString.split(" ");
    const [year, month, day] = datePart.split("-");
    return `${year}/${month}/${day}`;
  };
  useEffect(() => {
    if (skillSource) {
      formik.setFieldValue("proficiency", cohortSkill.ReqdProficiency || "");
      formik.setFieldValue(
        "startDate",
        skillSource.startDate ? formatDate2(skillSource.startDate) : ""
      );
      formik.setFieldValue(
        "endDate",
        skillSource.endDate ? formatDate2(skillSource.endDate) : ""
      );
    }
  }, [skillSource]);
  const handleChange =
    (field: string) =>
      (event: SelectChangeEvent | React.ChangeEvent<HTMLInputElement>) => {
        formik.setFieldValue(field, event.target.value);
      };

  const handleReset = () => {
    formik.setFieldValue("startDate", "");
    formik.setFieldValue("endDate", "");
    formik.setFieldValue("proficiency", "");
  };
  return (
    <Box  component="form" onSubmit={formik.handleSubmit}>
      <Typography
        variant="h4"
        sx={{ color: "primary.main", mb: 3 }}
        align="center"
      >
        Add Timelines for the Skills
      </Typography>
      <Grid container spacing={3}>
        <Grid component="div" size={{ xs: 12 }}>
          <FormDropdown
            label="Select Proficiency"
            id="type-proficiency"
            value={formik.values.proficiency}
            onChange={handleChange("proficiency")}
            options={proficiencyOptions}
            error={
              formik.touched.proficiency
                ? Boolean(formik.errors.proficiency)
                : false
            }
            helperText={
              formik.touched.proficiency ? formik.errors.proficiency : ""
            }
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FormDateField label="Start Date" id="start-date"
            value={formik.values.startDate}
            onChange={handleChange("startDate")}
            error={
              formik.touched.startDate
                ? Boolean(formik.errors.startDate)
                : false
            } helperText={
              formik.touched.startDate ? formik.errors.startDate : ""
            } />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FormDateField label="End Date" id="end-date"
            value={formik.values.endDate}
            onChange={handleChange("endDate")}
            error={
              formik.touched.endDate
                ? Boolean(formik.errors.endDate)
                : false
            } helperText={
              formik.touched.endDate ? formik.errors.endDate : ""
            }
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Box sx={{ mt: 2, display: "flex", gap: 2, justifyContent: "center" }}>
            <Button
              variant="contained"
              color="primary"
              type="submit"
            >
              {formik.isSubmitting ? "Submitting..." : "Submit"}
            </Button>
            <Button variant="contained" color="error" onClick={handleReset}>
              Reset
            </Button>
            <Button variant="outlined" color="primary" onClick={onClose}>
              Close
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default UpdateSkillTimeline;
