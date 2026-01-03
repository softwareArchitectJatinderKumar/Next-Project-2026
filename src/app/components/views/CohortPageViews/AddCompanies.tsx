"use client";
import React from "react";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { useState } from "react";
import { Box } from "@mui/material";
import { Button } from "@mui/material";
import { Grid } from "@mui/material";
import { SelectChangeEvent } from "@mui/material";
import { TextField } from "@mui/material";
import { Typography } from "@mui/material";
import { Formik } from "formik";
import { FormDropdown } from "../../shared/CohortForm";
import { getaddcompaniesAction } from "@/app/actions/cohortAction/SelectCohortAction/getaddskillscompanyActiont";
import { useSession } from "next-auth/react";
import * as Yup from "yup"; // Add Yup for validation
interface AddMoreCompanyProps {
  selectedCohortId: string;
  onClose: () => void;
  companiesData?: any[];
  setReload: React.Dispatch<React.SetStateAction<boolean>>; // Add setReload
}
const AddMoreCompanies: React.FC<AddMoreCompanyProps> = ({
  selectedCohortId,
  onClose,
  companiesData,
  setReload,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { data: session } = useSession();
  const [addSkillSource, setAddSkillSource] = useState<string[]>([]);
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: { registerationNumber: number }[];
  };
  const cohortOptions = React.useMemo(
    () =>
      companiesData?.map((cohort) => ({
        value: cohort.id,
        label: cohort.cohort,
      })),
    [companiesData]
  );

  const validationSchema = Yup.object().shape({
    cohort: Yup.string().required("Cohort is required"),
    name: Yup.string().required("Name is required"),
    type: Yup.string().required("Type is required"),
    website: Yup.string().url("Invalid URL").required("Website is required"),
    salary: Yup.number()
      .required("Salary is required")
      .positive("Salary must be positive"),
  });

  const [formData, setFormData] = useState({
    cohort: selectedCohortId,
    website: "",
    type: "",
    name: "",
    salary: "",
  });

  const typeOptions = [
    { value: "national", label: "National" },
    { value: "international", label: "International " },
  ];
  const isFormValid = () => {
    return (
      formData.cohort !== "" &&
      formData.name !== "" &&
      formData.type !== "" &&
      formData.website != "" &&
      formData.salary != ""
    );
  };
  const handleSubmit = async (values: typeof formData) => {
    if (!session?.user?.token) {
      throw new Error("Session or token is missing");
    } else {
      try {
        setLoading(true);
        const selectedCohortData = companiesData?.find(
          (cohort) => cohort.id === values.cohort
        );

        if (!selectedCohortData) {
          setError("Selected cohort  not found");
          return;
        }
        const formData = {
          routeKey: "cohort.SaveCompany",
          method: "Post",
          body: {
            CohortId: selectedCohortData.id,
            RegNo: profilee?.profileData[0]?.registerationNumber.toString(),
            Name: values.name,
            Website: values.website,
            Salary: values.salary,
            Type: values.type,
          },
          IsFormData: false,
          IsQueryString: false,
        };
        const splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formData);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getaddcompaniesAction(Data);
        if (response.status === "success") {
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setAddSkillSource(parsedData);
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

  }
  const handleChange =
    (field: string) =>
      (event: SelectChangeEvent | React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
          ...formData,
          [field]: event.target.value,
        });
      };

  const handleReset = () => {
    setFormData({
      cohort: "",
      name: "",
      website: "",
      salary: "",
      type: "",
    });
  };
  return (
    <Box component="form">
      <Formik
        initialValues={formData}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ handleSubmit }) => (
          <>
            <Typography
              variant="h4"
              sx={{ color: "primary.main", mb: 3 }}
              align="center"
            >
              Add More Companies
            </Typography>
            <Grid container spacing={3}>
              <Grid component="div" size={{ xs: 12 }}>
                <FormDropdown
                  label="Select Cohort"
                  id="cohort-select"
                  value={formData.cohort}
                  onChange={handleChange("cohort")}
                  options={cohortOptions || []}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormDropdown
                  label="Select Type"
                  id="type-select"
                  value={formData.type}
                  onChange={handleChange("type")}
                  options={typeOptions}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Website"
                  id="website"
                  value={formData.website}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleChange("website")(e)
                  }
                  required
                  placeholder="Enter Website"
                  type="website"
                />
              </Grid>

              <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Name"
                  id="name"
                  value={formData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleChange("name")(e)
                  }
                  required
                  placeholder="Enter name"
                />
              </Grid>
              <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Salary"
                  id="salary"
                  value={formData.salary}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleChange("salary")(e)
                  }
                  required
                  placeholder="Enter salary"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={!isFormValid() || loading}
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={handleReset}
                  >
                    Reset
                  </Button>
                  <Button variant="outlined" color="primary" onClick={onClose}>
                    Close
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </>
        )}
      </Formik>
    </Box>
  );
};

export default AddMoreCompanies;
