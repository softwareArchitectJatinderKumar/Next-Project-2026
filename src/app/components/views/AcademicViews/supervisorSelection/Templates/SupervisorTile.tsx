import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Stack } from '@mui/system';
import Tooltip from '@mui/material/Tooltip';
import CardContainer from '../../Templates/CardContainer';
import Zoom from '@mui/material/Zoom';
import { Supervisor } from '@/app/api/interfaces/academicaffair/supervisorSelection/interfaces';
import { Grid } from '@mui/material';
interface SupervisorTileProps{ Supervisor:Supervisor; openProfileDialog: (decision: boolean) => void; openBookSlotDialog:(decision:boolean)=>void; handleSelectedSupervisor:(supervisor:Supervisor)=>void};
const SupervisorTile:React.FC<SupervisorTileProps>=({Supervisor,openProfileDialog,openBookSlotDialog,handleSelectedSupervisor})=>{
  return (
  <CardContainer>
    <Stack direction="column" spacing={1}>
      <Stack direction="row" spacing={3} alignItems="center">
        <img src={`data:image/jpeg;base64,${Supervisor.Picture}`} style={{height: 80, width: 80, display: "flex",margin: "auto",borderRadius:"50%",justifyContent:"center",alignItems:"center"}}/>
        {/* <Avatar src={`data:image/jpeg;base64,${Supervisor.Picture}`} sx={{ height: 80, width: 80 }}></Avatar> */}
        <Stack direction="column">
          <Tooltip slots={{ transition: Zoom }} title="UID::Name" arrow placement="right">
          <Typography variant="h6">{Supervisor.UId}::{Supervisor.EmployeeName}</Typography>
          </Tooltip>
          <Tooltip slots={{ transition: Zoom }} title="Discipline" arrow placement="right">
          <Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">{Supervisor.Discipline}</Typography>
          </Tooltip>
        </Stack>
      </Stack>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Grid size={6}>
            <Button fullWidth variant="outlined" color="primary" onClick={()=>{handleSelectedSupervisor(Supervisor); openProfileDialog(true);}}>Profile</Button>
          </Grid>
          <Grid size={6}>
            {Supervisor.Check==="0"?<Button fullWidth variant="outlined" color="primary" onClick={()=>{handleSelectedSupervisor(Supervisor); openBookSlotDialog(true);}}>Book Slot</Button>:<Button size="medium" fullWidth disabled color="primary">Booked</Button>}
          </Grid>
        </Stack>
      </Stack>
  </CardContainer>
  );
};
export default SupervisorTile;