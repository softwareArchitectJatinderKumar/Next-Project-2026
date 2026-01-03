"use client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { useSelector } from "@/store/hooks";
import { AppState } from "@/store/store";
import { useTheme } from "@mui/material/styles";
import Image from "next/image";
import { Box, Avatar } from "@mui/material";
import { IconCheck, IconLoader } from "@tabler/icons-react";

interface Props {
    title:string;
    isDone:boolean;
}
const TopCard: React.FC<Props> = ({ title,isDone }) => {
  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const borderColor = theme.palette.divider;
  const info = theme.palette.info.main;
  const infolight = theme.palette.info.light;
  const warning = theme.palette.warning.main;
  const warninglight = theme.palette.warning.light;
  return (
    <Card
      sx={{
        padding: 0,
        border: !customizer.isCardShadow ? `1px solid ${borderColor}` : "none",
        position: "relative",
        height: 120,
      }}
      elevation={0}
      variant={!customizer.isCardShadow ? "outlined" : undefined}
    >
    <Image
      src={
        isDone
          ? "/images/Homepageimage/top-info-shape.png"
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
          <Typography variant="h6">{title}</Typography>
          {isDone ? <Avatar sx={{ bgcolor: info,color: infolight,width: 35, height: 35 }}><IconCheck size={30}/></Avatar>:<Avatar sx={{ bgcolor: warning,color: warninglight,width: 35, height: 35 }}><IconLoader size={30}/></Avatar>}
        </Box>
      </CardContent>
    </Card>
  ); 
};

export default TopCard;
