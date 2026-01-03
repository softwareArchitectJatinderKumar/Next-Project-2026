'use client'
import { JSX } from "react";
import { Stack, Typography } from "@mui/material";
import CardContainer from "../../Templates/CardContainer";
import { FileToDownload } from "@/app/api/interfaces/academicaffair/researchScholarCorner/interfaces";
import { useTheme } from '@mui/material/styles';
import { IconFile, IconFileTypeDocx, IconFileTypePdf, IconFileTypePpt, IconFileTypeTxt, IconFileTypeXls, IconFileTypeZip, IconFileZip, IconDownload } from "@tabler/icons-react";
interface Props{fileToDownload:FileToDownload;}
const FileTile:React.FC<Props>=({fileToDownload})=>{
    const theme = useTheme();
    const primaryColor = theme.palette.primary.main;
    const fileTypeIconMap = new Map<string, JSX.Element>([
        ['pdf', <IconFileTypePdf height={60} width={60} color={primaryColor}/>],
        ['rar', <IconFileZip height={60} width={60} color={primaryColor}/>],
        ['docx', <IconFileTypeDocx height={60} width={60} color={primaryColor}/>],
        ['txt', <IconFileTypeTxt height={60} width={60} color={primaryColor}/>],
        ['zip', <IconFileTypeZip height={60} width={60} color={primaryColor}/>],
        ['pptx', <IconFileTypePpt height={60} width={60} color={primaryColor}/>],
        ['xlsx', <IconFileTypeXls height={60} width={60} color={primaryColor}/>],
        ['other', <IconFile height={60} width={60} color={primaryColor}/>],
        ]);
    const ext = fileToDownload.name.split('.').pop()?.toLowerCase() || 'other';
    const icon = fileTypeIconMap.get(ext) || fileTypeIconMap.get('other');
    return (
        <CardContainer>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
        {icon}
        <Typography variant="h6" mb={1} sx={{flex: 1,minWidth: 0,wordBreak: 'break-word',overflowWrap: 'break-word',whiteSpace: 'normal',marginX: 2, }}>{fileToDownload.name.replace(/\.[^/.]+$/, '')}</Typography>
        <IconDownload width={30} color={primaryColor} onClick={()=>{window.open(fileToDownload.url,'_blank');}} style={{ cursor: 'pointer' }}/>
        </Stack>
    </CardContainer>
    )
}
export default FileTile;