"use client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { useSelector } from "@/store/hooks";
import { AppState } from "@/store/store";
import { useTheme } from "@mui/material/styles";
import Image from "next/image";
import { Box, Popover, IconButton, Avatar, Button } from "@mui/material";
import { CourseWorkDetails } from "@/app/api/interfaces/academicaffair/scholarDashboard/interfaces";
import { IconCheck, IconTrendingUp, IconLoader, IconInfoCircle } from "@tabler/icons-react";
import { useState } from "react";

interface Props {
  activity: CourseWorkDetails;
  openRegisterationDialog: (decision:boolean) => void;
}
const CourseWorkTopCard: React.FC<Props> = ({ activity,openRegisterationDialog }) => {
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
        activity.CompletionStatus == 3
          ? "/images/Homepageimage/top-info-shape.png"
          : activity.CompletionStatus == 2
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
          <Typography variant="h6">{activity.Name}</Typography>
          {activity.CompletionStatus == 3 ? <Avatar sx={{ bgcolor: info,color: infolight,width: 35, height: 35 }}><IconCheck size={30}/></Avatar>: activity.CompletionStatus == 2? <Avatar sx={{ bgcolor: warning,color: warninglight,width: 35, height: 35 }}><IconLoader size={30}/></Avatar> : <Avatar sx={{ bgcolor: error,color: errorlight,width: 35, height: 35 }}><IconTrendingUp size={30}/></Avatar>}
        </Box>
        <Box display="flex" alignItems="center">
          <Typography component="span" variant="subtitle2" fontSize="14px">
            {activity.Status}
          </Typography>
            <IconButton size="small" onClick={handleIconClick}>
            <IconInfoCircle color={primary} />
          </IconButton>
          {activity.Status === "Upcoming" && (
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
      bgcolor: activity.CompletionStatus == 3 ? info:activity.CompletionStatus == 2? warning:error,
      color: "white",
      px: 2,
      py: 1
    }}
  >
    <Typography variant="subtitle1" fontWeight="bold">
      {activity.Name} Details
    </Typography>
  </Box>
  <Box sx={{bgcolor: activity.CompletionStatus == 3 ? infolight:activity.CompletionStatus == 2? warninglight:errorlight}}>
        <Box margin={2}>
            {activity.Details &&
            activity.Details.split(",").map((detail, index) => {
                const [subject, grade] = detail.split("-");
                return (
                <Box key={index} display="flex" alignItems="center" gap={1} mb={0.5}>
                    <Avatar
                    sx={{ width: 32,height: 32,fontSize: 14,bgcolor: info}}>
                    {grade}
                    </Avatar>
                    <Typography variant="subtitle2">{subject}</Typography>
                </Box>
                );
            })}

          </Box></Box></Box>
      </Popover>
    </Card>
  ); 
};

export default CourseWorkTopCard;
