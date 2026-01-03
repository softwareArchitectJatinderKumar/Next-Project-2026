'use client'
import { FileToDownload } from "@/app/api/interfaces/academicaffair/researchScholarCorner/interfaces";
import { Grid } from "@mui/material";
import { useEffect, useState } from "react";
import FileTile from "./Templates/FileTile";
const ResearchScholarCorner = () => {
    const [files, setFiles] = useState<FileToDownload[]>([]);
    useEffect(() => {
        setFiles([
  { name: 'Handbook for Ph.D. Scholars - [Edition-1].pdf', url: "https://ums.lpu.in/lpuums/offline/PhD_handbook_Edition1.pdf" },
  { name: 'Ph.D. Annexures.rar', url: "https://ums.lpu.in/lpuums/offline/PhDAnnexures.rar" }
])},[]);
return (
    <div>
        {files && <Grid container spacing={3}>
        {files.map((file,index) => {
        return <Grid key={index} size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
        <FileTile fileToDownload={file}/></Grid>
        })}
        </Grid>}
    </div>
)
}
export default ResearchScholarCorner;