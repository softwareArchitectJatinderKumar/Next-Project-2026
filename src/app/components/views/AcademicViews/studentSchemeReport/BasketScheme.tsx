"use client";
import { BasketInterface } from "@/app/api/interfaces/academicaffair/studentSchemeReport/interface";
import { Grid, Stack, Typography, Divider, Box, Chip, Card } from "@mui/material";
import { IconBook } from "@tabler/icons-react";

interface BasketSchemeProps {
  basket: BasketInterface[]; 
  selectTermId?: string;
  selectedSpecialization?: string;
  getGradient?: () => string;
  heighlightColor?: string;
}

const BasketScheme = ({ basket, selectTermId, selectedSpecialization, getGradient, heighlightColor,}: BasketSchemeProps) => {
  return (
    <Grid container spacing={3} mt={1} mb={3} alignItems="stretch">
      {basket.map((course, i) => (
        <Grid size={{ xs: 12, md: 6, lg: 4 }} key={i} sx={{ display: "flex" }}>
          <Card sx={{ display: "flex", flexDirection: "column", flexGrow: 1,transition: "0.3s","&:hover": { boxShadow: 15 }, p: 2,  }} >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Box sx={{ display: "flex", alignItems: "center",justifyContent: "center", width: 50, height: 50, borderRadius: "50%", background: getGradient ? getGradient() : heighlightColor || "#f0f0f0",}}>
                <IconBook size={20} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}> Course Code: {course.courseCode}</Typography>
            </Stack>
            <Typography variant="subtitle2" sx={{ mt: 1, fontWeight: "bold" }}> Course Title: {course.courseTitle} </Typography>
            <Divider sx={{ my: 1 }} />
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip size="small" label={<span> L: <b>{course.l}</b> </span> }/>
              <Chip size="small" label={ <span> T: <b>{course.t}</b> </span> }/>
              <Chip size="small" label={ <span> P: <b>{course.p}</b> </span>}
              />
            </Stack>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default BasketScheme;