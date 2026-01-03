import { StudentUserInterface } from "@/app/api/interfaces/academic/phdCourseWork/interface";
import { Box, Grid, Typography } from "@mui/material";

export default function UserInfo({user, ta, brd}: { user: Partial<StudentUserInterface>,ta: any, brd: any}  ) {
    return (
        <Box mb={2} textAlign={ta} borderRadius={brd}>
            <Grid container spacing={2} px={5}>
                <Grid size={6}>
                    <Typography variant="subtitle2" color="textSecondary" >
                        Name:
                    </Typography>
                    <Typography variant="body1" fontWeight="bold">
                        {user?.studentName}
                    </Typography>
                </Grid>

                <Grid size={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                        Mail:
                    </Typography>
                    <Typography variant="body1" fontWeight="bold">
                        {user?.studentEmail}
                    </Typography>
                </Grid>

                <Grid size={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                        Mobile:
                    </Typography>
                    <Typography variant="body1" fontWeight="bold">
                        {user?.studentMobile}
                    </Typography>
                </Grid>

                <Grid size={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                        Selected Course Work:
                    </Typography>
                    <Typography variant="body1" fontWeight="bold">
                        {user?.selected}
                    </Typography>
                </Grid>
            </Grid>
        </Box>
    )
}