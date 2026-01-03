"use client"
import { Fee } from "@/app/api/interfaces/academicaffair/grievance/interfaces";
import CardContainer from "../../Templates/CardContainer"
import { Typography } from "@mui/material";
const Tile:React.FC<Fee>=({category,fee})=>{
return(
<CardContainer minElevation={10} maxElevation={24}>
<Typography variant="h6" mb={1}>{category}</Typography>
<Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">
    ₹ {fee}
</Typography>
</CardContainer>
)
}
export default Tile;