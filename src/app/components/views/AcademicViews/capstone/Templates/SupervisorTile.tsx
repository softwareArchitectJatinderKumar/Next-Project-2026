import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Stack } from '@mui/system';
import Tooltip from '@mui/material/Tooltip';
import CardContainer from '../../Templates/CardContainer';
import Zoom from '@mui/material/Zoom';
import { Supervisor } from '@/app/api/interfaces/academicaffair/capstone/interfaces';
interface SupervisorTileProps{ Supervisor:Supervisor; openDialog: (decision: boolean) => void; selectSupervisor: (decision: Supervisor) => void;};
const SupervisorTile:React.FC<SupervisorTileProps>=({Supervisor,openDialog,selectSupervisor})=>{
  return (
    <CardContainer>
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
        <Stack direction="row" spacing={2}>
            <Stack spacing={2}>
            <Avatar src="/images/profile/user-1.jpg" sx={{ height: 80, width: 80 }}></Avatar>
            <Button variant="outlined" color="primary" onClick={()=>{openDialog(true); selectSupervisor(Supervisor)}}>
            Profile
            </Button>
            </Stack>
            <Box>
            <Tooltip slots={{ transition: Zoom }} title="UID::Name" arrow placement="right">
            <Typography variant="h6" mb={1}>
                {Supervisor.uid}::{Supervisor.name}
            </Typography>
            </Tooltip>
            <Tooltip slots={{ transition: Zoom }} title="Department" arrow placement="right">
            <Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">
            {Supervisor.department}
            </Typography>
            </Tooltip>
            <Tooltip slots={{ transition: Zoom }} title="Area of Specialization" arrow placement="right">
            <Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">
            {Supervisor.specialization}
            </Typography>
            </Tooltip>
            <Tooltip slots={{ transition: Zoom }} title="No. Of Groups" arrow placement="right">
            <Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">
            Seats : {Supervisor.groupCount}
            </Typography>
            </Tooltip>
            </Box>
        </Stack>
        </Stack>
    </CardContainer>
  );
};

export default SupervisorTile;
