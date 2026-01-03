import { darken, lighten, useTheme } from "@mui/material";
import { AttachFileOutlined, DescriptionOutlined, DownhillSkiingOutlined, Download, DownloadOutlined, MailOutline } from "@mui/icons-material";
import { Box, Card, CardContent, Divider, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material"




const DownloadFile = () => {
    const theme = useTheme();

    const fileToDownload = [
        {
            fileName: 'Tution Certificate',
            logo: <MailOutline />
        },
        {
            fileName: 'Demand form',
            logo: <DescriptionOutlined />
        },
        {
            fileName: 'Fee Structure',
            logo: <DescriptionOutlined />
        },
        {
            fileName: 'Fee Reimbursement',
            logo: <AttachFileOutlined />
        },

    ];

    return (
       
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1, bgcolor: lighten(theme.palette.primary.main, 0.7), p: 2 }}>
            <Box sx={{ display: "flex", gap: 1 }}>
                <Typography variant="h6" sx={{ color: darken(theme.palette.primary.contrastText, 0.8), ml: 1, mb: 1 }}>{'Download Section'}</Typography>
                <DownloadOutlined htmlColor={darken(theme.palette.primary.contrastText, 0.8)} fontSize='medium' />
            </Box>
            
            <Box
                sx={{
                    height: '100%',
                    gap: 2,
                    display: "flex",
                    flexDirection:{xs:"column",md:"row"},
                    bgcolor: lighten(theme.palette.primary.main, 0.7), // Light blue-gray background for the content area
                    borderRadius: 1,
                    px: 1,
                    py: 0,
                    '&::-webkit-scrollbar': {
                        // width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        backgroundColor: lighten(theme.palette.primary.main, 0.7),
                        borderRadius: '10px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        backgroundColor: lighten(theme.palette.primary.main, 0.5),
                        borderRadius: '10px',
                    },
                    '&::-webkit-scrollbar-thumb:hover': {
                        backgroundColor: '#8fa8c7',
                    },
                }}
            >
                {fileToDownload.map((eachFile, key) => (
                    <DownloadBox key={key} eachFile={eachFile} />
                ))}

            </Box>
        </Box>
       
    )
}

const DownloadBox = ({ eachFile }: any) => {
    const theme = useTheme();
    return (
        <Box
            sx={{
                cursor: 'pointer',
                height: '100%',
                width:"100%",
                bgcolor:theme.palette.primary.main,
                p: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                '&:hover': {
                    bgcolor: theme.palette.primary.light,
                    color: theme.palette.primary.main,
                },
                color: darken(theme.palette.primary.contrastText, 0),
            }}
        >
            <Typography variant="body1">
                {eachFile.fileName}
            </Typography>
            {eachFile?.logo || 'logo'}
        </Box>
    )
}

export default DownloadFile;