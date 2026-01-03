import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Stack } from '@mui/system';
import Tooltip from '@mui/material/Tooltip';
import Zoom from '@mui/material/Zoom';
import { Student } from '@/app/api/interfaces/academicaffair/capstone/interfaces';
import CardContainer from '../../Templates/CardContainer';
interface Props { student: Student; removeStudent?: (regno: string) => void; }
const StudentTile:React.FC<Props>=({ student, removeStudent })=>{
  return (
    <CardContainer>
    <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
    <Stack spacing={2}>
    <Avatar src="/images/profile/user-1.jpg" sx={{ height: 80, width: 80 }}></Avatar>
    {removeStudent && <Button size="small" variant="text" color="error"onClick={() => {removeStudent(student.regno)}}>
    Remove
    </Button>}
    </Stack>
    <Box>
    <Tooltip slots={{ transition: Zoom }} title="Registeration Number" arrow placement="right">
    <Typography variant="h6" mb={1}>
        {student.regno}
    </Typography>
    </Tooltip>
    <Tooltip slots={{ transition: Zoom }} title="Name" arrow placement="right">
    <Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">
        {student.name}
    </Typography>
    </Tooltip>
    </Box>
    </Stack>
    </CardContainer>
  );
};
export default StudentTile;