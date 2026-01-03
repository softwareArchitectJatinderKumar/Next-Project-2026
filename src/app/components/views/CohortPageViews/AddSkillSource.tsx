"use client";
import React from "react";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { useState, useRef } from "react";
import {
  Box,
  Button,
  Grid,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import { FormDateField, FormDropdown, getDateRangeValidationSchema } from "../../shared/CohortForm";
import { getaddskillsourceAction } from "@/app/actions/cohortAction/SelectCohortAction/getaddskillscompanyActiont";
import { useSession } from "next-auth/react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { Formik } from "formik";
interface AddSkillSourceProps {
  selectedCohortId: string;
  onClose: () => void;
  skillSourceData?: any[];
  setReload: React.Dispatch<React.SetStateAction<boolean>>; // Add setReload

}
const typeOptions = [
  { value: "moocs", label: "MOOCs" },
  { value: "industryCertification", label: "IndustryCertification " },
  { value: "competitions", label: "Competitions " },
  { value: "hackathons", label: "Hackathons " },
];
const proficiencyOptions = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];
const validationSchema = Yup.object({
  cohort: Yup.string().required("Cohort is required"),
  skill: Yup.string().required("Skill is required"),
  proficiency: Yup.string().required("Proficiency is required"),
  type: Yup.string().required("Type is required"),
  name: Yup.string().required("Name is required"),
  url: Yup.string().url("Invalid URL").required("URL is required"),
  ...getDateRangeValidationSchema().fields,
});
const AddSkillSource: React.FC<AddSkillSourceProps> = ({
  selectedCohortId,
  onClose,
  skillSourceData,
  setReload
}) => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const isDataFetched = useRef(false);
  const { data: session } = useSession();
  const [addSkillSource, setAddSkillSource] = useState<string[]>([]);
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: { registerationNumber: number }[];
  };
  const cohortOptions = React.useMemo(
    () =>
      skillSourceData?.map((cohort) => ({
        value: cohort.id,
        label: cohort.cohort,
      })),
    [skillSourceData]
  );
  const skillOptions = React.useMemo(() => {
    const allSkills = skillSourceData?.flatMap((cohort) =>
      cohort.cohortSkills.map((skill: { id: string; skill: string }) => ({
        value: skill.id,
        label: skill.skill,
      }))
    );
    // Remove duplicates if any
    return Array.from(
      new Map(allSkills?.map((item) => [item.value, item])).values()
    );
  }, [skillSourceData]);
  const formik = useFormik({
    initialValues: {
      cohort: selectedCohortId.split(",")[0] || "",
      skill: "",
      startDate: "",
      endDate: "",
      proficiency: "",
      type: "",
      name: "",
      url: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      if (!session?.user?.token) {
        throw new Error("Session or token is missing");
      }
      else {
        try {
          setLoading(true);
          const selectedCohort = skillSourceData?.find(c => c.Id === values.cohort);
          const selectedSkill = selectedCohort?.cohortSkills?.find((s: { id: string; }) => s.id === values.skill);

          if (!selectedCohort || !selectedSkill) {
            setError("Selected cohort or skill not found.");
            return;
          }

          const payload = {
            routeKey: "cohort.SaveAddMoreSkill",
            method: "Post",
            body: {
              CohortId: selectedCohort.id,
              SkillId: selectedSkill.id,
              StartDate: values.startDate,
              EndDate: values.endDate,
              RegNo: profilee?.profileData[0]?.registerationNumber.toString(),
              Name: values.name,
              Url: values.url,
              Type: values.type,
            },
            IsFormData: false,
            IsQueryString: false,
          };
          const token = session?.user?.token;
          const key = token.split("NEXT2121ANG")[1];
          const encrypted = encryptData(JSON.stringify(payload), key);
          const response = await getaddskillsourceAction(encrypted.Data);
          if (response.status === "success") {
            const decryptedData = decryptDataforResponse(response.ApiData, key);
            const parsedData = JSON.parse(decryptedData);
            setAddSkillSource(parsedData);
            setReload((prev) => !prev);
            onClose();
          } else {
            setError(response.message || "Failed to add skill source");
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unknown error");
        } finally {
          setLoading(false);
        }
      }
    }
  });

  const handleChange =
    (field: string) =>
      (event: SelectChangeEvent | React.ChangeEvent<HTMLInputElement>) => {
        formik.setFieldValue(field, event.target.value);
      };

  const handleReset = () => {
    formik.setFieldValue("cohort", "");
    formik.setFieldValue("skill", "");
    formik.setFieldValue("startDate", "");
    formik.setFieldValue("endDate", "");
    formik.setFieldValue("proficiency", "");
    formik.setFieldValue("type", "");
    formik.setFieldValue("name", "");
    formik.setFieldValue("url", "");
  };
  return (
    <Box component="form" onSubmit={formik.handleSubmit} noValidate>
      <Typography
        variant="h4"
        sx={{ color: "primary.main", mb: 3 }}
        align="center"
      >
        Add More Skill Source
      </Typography>
      <Grid container spacing={3}>
        <Grid component="div" size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <FormDropdown
            label="Select Cohort"
            id="cohort-select"
            value={formik.values.cohort}
            onChange={handleChange("cohort")}
            error={formik.touched.cohort && !!formik.errors.cohort}
            helperText={
              formik.touched.cohort ? formik.errors.cohort : ""
            }
            options={cohortOptions || []}
          />
        </Grid>
        <Grid component="div" size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <FormDropdown
            label="Select Skill"
            id="skill-select"
            value={formik.values.skill}
            onChange={handleChange("skill")}
            error={formik.touched.skill && !!formik.errors.skill}
            helperText={
              formik.touched.skill ? formik.errors.skill : ""
            }
            options={skillOptions}
          />
        </Grid>

        <Grid component="div" size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <FormDropdown
            label="Select Type"
            id="type-select"
            value={formik.values.type}
            onChange={handleChange("type")}
            error={formik.touched.type && !!formik.errors.type}
            helperText={
              formik.touched.type ? formik.errors.type : ""
            }
            options={typeOptions}
          />
        </Grid>

        <Grid component="div" size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <FormDropdown
            label="Select Proficiency"
            id="type-proficiency"
            value={formik.values.proficiency}
            onChange={handleChange("proficiency")}
            options={proficiencyOptions}
            error={formik.touched.proficiency && !!formik.errors.proficiency}
            helperText={
              formik.touched.proficiency ? formik.errors.proficiency : ""
            }
          />
        </Grid>
        <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <FormDateField
            label="Start Date"
            id="start-date"
            value={formik.values.startDate}
            onChange={handleChange("startDate")}
            error={formik.touched.startDate && !!formik.errors.startDate}
            helperText={
              formik.touched.startDate ? formik.errors.startDate : ""
            }
          />
        </Grid>
        <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <FormDateField
            label="End Date"
            id="end-date"
            value={formik.values.endDate}
            onChange={handleChange("endDate")}
            error={formik.touched.endDate && !!formik.errors.endDate}
            helperText={
              formik.touched.endDate ? formik.errors.endDate : ""
            }
          />
        </Grid>
        <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <TextField
            fullWidth
            label="Name"
            id="name"
            value={formik.values.name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange("name")(e)
            }
            error={formik.touched.name && !!formik.errors.name}
            helperText={
              formik.touched.name ? formik.errors.name : ""
            }
          />
        </Grid>

        <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <TextField
            fullWidth
            label="URL"
            id="url"
            value={formik.values.url}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange("url")(e)
            }
            error={formik.touched.url && !!formik.errors.url}
            helperText={
              formik.touched.url ? formik.errors.url : ""
            }
            placeholder="Enter URL"
            type="url"
          />
        </Grid>
        <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
          <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              color="primary"
              type="submit"
              disabled={loading}
            // disabled={!isFormValid() || loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </Button>
            <Button variant="contained" color="error" onClick={handleReset}>
              Reset
            </Button>
            <Button variant="outlined" color="primary" onClick={onClose}>
              Close
            </Button>
          </Box>
        </Grid>
        {error && (
          <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
            <Typography color="error">{error}</Typography>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default AddSkillSource;
