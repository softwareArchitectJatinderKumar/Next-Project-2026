"use client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { useSelector } from "@/store/hooks";
import { AppState } from "@/store/store";
import { useTheme } from "@mui/material/styles";
import Image from "next/image";
import { Box, Popover, IconButton, Avatar, Button } from "@mui/material";
import { ActivityDetails } from "@/app/api/interfaces/academicaffair/scholarDashboard/interfaces";
import { IconFileTypePdf, IconPoint, IconCheck, IconTrendingUp, IconLoader, IconInfoCircle } from "@tabler/icons-react";
import { useState } from "react";

interface Props {
  activity: ActivityDetails;
  openRegisterationDialog: (decision:boolean) => void;
}
const TopCard: React.FC<Props> = ({ activity,openRegisterationDialog }) => {
  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const borderColor = theme.palette.divider;
  const primary = theme.palette.primary.main;
  const error = theme.palette.error.main;
  const errorlight = theme.palette.error.light;
  const info = theme.palette.info.main;
  const infolight = theme.palette.info.light;
  const warning = theme.palette.warning.main;
  const warninglight = theme.palette.warning.light;
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleIconClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <Card
      sx={{
        padding: 0,
        border: !customizer.isCardShadow ? `1px solid ${borderColor}` : "none",
        position: "relative",
        height: 120,
      }}
      elevation={24}
      variant={!customizer.isCardShadow ? "outlined" : undefined}
    >
    <Image
      src={
        activity.ActivityCompletionStatus == 3
          ? "/images/Homepageimage/top-info-shape.png"
          : activity.ActivityCompletionStatus == 2
          ? "/images/Homepageimage/top-warning-shape.png"
          : "/images/Homepageimage/top-error-shape.png"
      }
      alt="img"
      className="top-img"
      width={59}
      height={81}
      loading="eager"
      priority
    />
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h6">{activity.ActivityTitle}</Typography>
          {activity.ActivityCompletionStatus == 3 ? <Avatar sx={{ bgcolor: info,color: infolight,width: 35, height: 35 }}><IconCheck size={30}/></Avatar>: activity.ActivityCompletionStatus == 2? <Avatar sx={{ bgcolor: warning,color: warninglight,width: 35, height: 35 }}><IconLoader size={30}/></Avatar> : <Avatar sx={{ bgcolor: error,color: errorlight,width: 35, height: 35 }}><IconTrendingUp size={30}/></Avatar>}
        </Box>
        <Box display="flex" alignItems="center">
          <Typography component="span" variant="subtitle2" fontSize="14px">
            {activity.ActivityStatus}
          </Typography>
            <IconButton size="small" onClick={handleIconClick}>
            <IconInfoCircle color={primary} />
          </IconButton>
            {activity.ActivityFile !== "" && (<IconButton size="small" onClick={() => window.open(activity.ActivityFile, "_blank")}>
            <IconFileTypePdf color={primary} />
          </IconButton>)}
            {activity.ActivityStatus === "Upcoming" && (
              <Button variant="outlined" size="small" color="primary" onClick={() => {openRegisterationDialog(true);}}>Register</Button>
            )}
        </Box>
      </CardContent>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      ><Box width={300}>
        <Box
    sx={{
      bgcolor: activity.ActivityCompletionStatus == 3 ? info:activity.ActivityCompletionStatus == 2? warning:error,
      color: "white",
      px: 2,
      py: 1
    }}
  >
    <Typography variant="subtitle1" fontWeight="bold">
      {activity.ActivityTitle} Details
    </Typography>
  </Box>
  <Box sx={{bgcolor: activity.ActivityCompletionStatus == 3 ? infolight:activity.ActivityCompletionStatus == 2? warninglight:errorlight}}>
        <Box margin={2}>
          <Typography variant="h6">Topic</Typography>
          {activity.ActivityTopic!=="" ? 
            <Typography variant="subtitle2">
              {activity.ActivityTopic}
            </Typography> : <Typography variant="subtitle2">No topics available</Typography>}
          <br/>
          <Typography variant="h6">Objectives</Typography>
          {activity.ActivityObjectives.length>0 ? activity.ActivityObjectives.map((objective, index) => (
            <Typography key={index} variant="subtitle2">
           <IconPoint size={15}/>{objective}
            </Typography>
          )) : <Typography variant="subtitle2">No objectives available</Typography>}
          </Box></Box></Box>
      </Popover>
    </Card>
  ); 
};

export default TopCard;
