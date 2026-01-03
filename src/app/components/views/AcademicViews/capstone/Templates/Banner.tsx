'use client'
import { SupervisorDetails } from '@/app/api/interfaces/academicaffair/capstone/interfaces';
import { CardContent, Typography, Avatar, Badge, Card, Button } from '@mui/material';
import { Box } from '@mui/system';
import { Colors } from '@/app/api/interfaces/academicaffair/interfaces';
import InlineItemCard from '@/app/components/shared/InlineItemCard';
interface BannerProps{
    SupervisorDetails:SupervisorDetails;
}
const Banner: React.FC<BannerProps>= ({SupervisorDetails}) => {
    const colors: Colors["buttonColors"]=["primary", "secondary", "error", "info", "success", "warning"];
  return (
    <Card elevation={10} style={{ padding: '16px', height: '100%' }}>
      <CardContent sx={{ p: '0px' }}>
        <Typography variant="h5" textAlign="center" mb={3}>
        {SupervisorDetails.UId} :: {SupervisorDetails.Name}
        </Typography>
        <Box textAlign="center">
          <Badge color="error" overlap="circular">
            <Avatar src={"/images/   /user-3.jpg"} alt="userBg" sx={{ width: 140, height: 140 }} />
          </Badge>
          <Typography variant="h5" mt={3}>
            {SupervisorDetails.ParentDomain}
          </Typography>
          <br/>
          <InlineItemCard>
            {SupervisorDetails.AreaOfSpecializationInterest.map((specialization,index)=>{
                return <Button size="medium" key={index} variant="outlined" color={colors[index % 6]}>
                  {specialization}</Button>
            })}</InlineItemCard>
        </Box>
      </CardContent>
    </Card>
  );
};
export default Banner;