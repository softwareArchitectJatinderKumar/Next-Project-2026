"use client";
import { Button, Grid, TextField, Typography } from "@mui/material";
import { Member } from "@/app/api/interfaces/academicaffair/studentRevenueIdea/interfaces";

import CustomTableComponent from "../../Templates/CustomTableComponent";
import { Column } from "@/app/api/interfaces/academicaffair/interfaces";

interface TeamMemberFormProps {
  formik: any;
  Teammember: Member[];
  setTeammember: React.Dispatch<React.SetStateAction<Member[]>>;
  setDeleteVid: (val: string) => void;
  handleFetch: (team: string) => Promise<Member | null>; 
}

const TeamMemberForm = ({ formik, Teammember, setTeammember, setDeleteVid, handleFetch }: TeamMemberFormProps) => {
  const columns: Column[] = [
    { name: "regNo", width: "15%" },
    { name: "name", width: "20%" },
    { name: "description", width: "40%" },
    {
      name: "Remove",
      width: "10%",
      contentType: "button",
      ButtonForRow: {
        label: "Remove",
        onClick: (row: Member) => setDeleteVid(row.regNo),
      },
    },
  ];

const isLimitReached = Teammember.length >= 4;
const handleAddTeam = async () => {
  const { teamMemberVID, teamMemberDescription } = formik.values;
  if (!teamMemberVID || !teamMemberDescription) return;
  if (Teammember.some((m) => m.regNo === teamMemberVID)) {
    formik.setFieldError("teamMemberVID", "This team member is already added.");
    formik.setFieldTouched("teamMemberVID", true, false); 
    return;
  }
  if (
    Teammember.some(
      (m) =>
        m.description.trim().toLowerCase() ===
        teamMemberDescription.trim().toLowerCase()
    )
  ) {
    formik.setFieldError(
      "teamMemberDescription",
      "This description is already used by another team member."
    );
    formik.setFieldTouched("teamMemberDescription", true, false); 
    return;
  }
  const fetchedMember = await handleFetch(teamMemberVID);
    if (!fetchedMember || !fetchedMember.name) {
    formik.setFieldError("teamMemberVID", "Student is not found .");
    formik.setFieldTouched("teamMemberVID", true, false);
    return;
  }


  const newMember: Member = {
    regNo: teamMemberVID,
    name: fetchedMember.name,
    description: teamMemberDescription,
  };
  setTeammember((prev) => [...prev, newMember]);
  formik.setFieldValue("teamMemberVID", "");
  formik.setFieldValue("teamMemberDescription", "");
  formik.setFieldTouched("teamMemberVID", false, false); 
  formik.setFieldTouched("teamMemberDescription", false, false); 
};
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
        <Typography mb={1}>Team Member Registration Number:</Typography>
        <TextField
          fullWidth
          name="teamMemberVID"
          value={formik.values.teamMemberVID}
           onChange={(e) => {const val = e.target.value;if (/^\d*$/.test(val)) {formik.handleChange(e); }}}
          disabled={isLimitReached}
          error={(formik.touched.teamMemberVID && Boolean(formik.errors.teamMemberVID)) || isLimitReached}
          helperText={
            isLimitReached
              ? "Only 4 team members are allowed"
              : formik.touched.teamMemberVID
              ? formik.errors.teamMemberVID
              : ""
          }
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
        <Typography mb={1}>Roll of team Memebr:</Typography>
        <TextField
  name="teamMemberDescription"
  disabled={isLimitReached}
  fullWidth
  value={formik.values.teamMemberDescription}
  onChange={(e) => {
    const val = e.target.value;
    if (val.length <= 50) {
      formik.handleChange(e);
    }
  }}
  error={
    formik.touched.teamMemberDescription &&
    Boolean(formik.errors.teamMemberDescription)
  }
  helperText={
    (formik.touched.teamMemberDescription &&
      formik.errors.teamMemberDescription) ||
    `${formik.values.teamMemberDescription.length}/50 characters`
  }
/>

      </Grid>
      <Grid container justifyContent="flex-end" size={{ xs: 12 }}>
        <Button
          variant="contained"
          sx={{ mt: { xs: 1, sm: 2, md: 0 } }}
          type="button"
          disabled={isLimitReached}
          onClick={handleAddTeam}
        >
          Add Team
        </Button>
      </Grid>
     {Teammember.length > 0 && (
  <Grid size={{ xs: 12 }}>
    <CustomTableComponent
      key={JSON.stringify(Teammember)}
      columns={columns}
      data={Teammember}
    />
  </Grid>
)}
    </Grid>
  );
};

export default TeamMemberForm;