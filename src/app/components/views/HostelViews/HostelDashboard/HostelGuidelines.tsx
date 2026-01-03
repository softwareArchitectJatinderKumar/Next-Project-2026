

'use client';
import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  CardActionArea,
  Stack,
  Chip,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import DescriptionIcon from '@mui/icons-material/Description'; 
import { AppState, ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import Image from "next/image";

const HostelGuidelines = () => {
  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const borderColor = theme.palette.divider;
  
  const profile = useSelector((state: ProfileState) => state.profile) as {
    profileData: { studentUid: number }[];
  };
  
  const studentUid = profile?.profileData?.[0]?.studentUid || '';
  const isParentVersion = String(studentUid).startsWith("P");
  
  const handbookCard = {
    title: "Hostel Residents Handbook",
    subtitle: "Complete Guidelines & Rules",
    description: "Download the official handbook containing all hostel rules, regulations, policies, and guidelines for residents.",
    icon: <DescriptionIcon sx={{ fontSize: 40, color: 'white' }} />,
    bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    link: isParentVersion 
      ? "https://ums.lpu.in/lpuums/Static%20Information/HostelHandBook/Hostel%20Residents%20Handbook%20(2024-25)_Parent%20Version.pdf"
      : "https://ums.lpu.in/lpuums/Static%20Information/HostelHandBook/Hostel%20Residents%20Handbook%20(2025-26)_Student%20Version.pdf",
    version: isParentVersion ? "Parent Version (2024-25)" : "Student Version (2025-26)",
    fileType: "PDF Document",
    fileSize: "~5-10 MB",
  };

  const handleDownload = () => {
    window.open(handbookCard.link, '_blank');
  };

  return (
    <Grid container spacing={3} justifyContent="center">
      <Grid  size={{ lg: 6, sm: 10, xs: 12, md: 8 }}>
        <Card
          sx={{
            border: !customizer.isCardShadow ? `1px solid ${borderColor}` : 'none',
            borderRadius: 3,
            overflow: 'hidden',
            height: '100%',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: theme.shadows[8],
            },
          }}
          elevation={customizer.isCardShadow ? 4 : 0}
          variant={!customizer.isCardShadow ? "outlined" : undefined}
        >
          <CardActionArea 
            onClick={handleDownload}
            sx={{ 
              p: 3,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              '&:hover': {
                backgroundColor: 'action.hover',
              }
            }}
          >
            {/* Card Header with Icon */}
            <Stack 
              direction="row" 
              alignItems="center" 
              spacing={2} 
              sx={{ width: '100%', mb: 3 }}
            >
              <Box
                sx={{
                  background: handbookCard.bgColor,
                  borderRadius: 2,
                  p: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: 70,
                  height: 70,
                }}
              >
                {handbookCard.icon}
              </Box>
              
              <Box sx={{ flex: 1 }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  {handbookCard.title}
                </Typography>
                <Chip 
                  label={handbookCard.version}
                  size="small"
                  color={isParentVersion ? "secondary" : "primary"}
                  sx={{ fontWeight: 'medium' }}
                />
              </Box>
            </Stack>

            {/* Card Content */}
            <Box sx={{ flex: 1, mb: 3, width: '100%' }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="medium" 
                gutterBottom
                color="primary"
              >
                {handbookCard.subtitle}
              </Typography>
              
              <Typography 
                variant="body1" 
                color="text.secondary"
                paragraph
                sx={{ mb: 2 }}
              >
                {handbookCard.description}
              </Typography>
              
              {/* File Info Chips */}
              <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
                <Chip 
                  label={handbookCard.fileType} 
                  variant="outlined" 
                  size="small" 
                  sx={{ 
                    borderColor: 'primary.main', 
                    color: 'primary.main',
                    fontWeight: 'medium'
                  }}
                />
                <Chip 
                  label={handbookCard.fileSize} 
                  variant="outlined" 
                  size="small" 
                  sx={{ 
                    borderColor: 'info.main', 
                    color: 'info.main',
                    fontWeight: 'medium'
                  }}
                />
                <Chip 
                  label="Official Document" 
                  variant="outlined" 
                  size="small" 
                  sx={{ 
                    borderColor: 'success.main', 
                    color: 'success.main',
                    fontWeight: 'medium'
                  }}
                />
              </Stack>
            </Box>

            {/* Card Footer */}
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                pt: 2,
                borderTop: `1px solid ${borderColor}`,
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Click anywhere on this card to download
              </Typography>
              
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  color: 'primary.main',
                  fontWeight: 'bold',
                }}
              >
                <DownloadIcon fontSize="small" />
                <Typography variant="body2" fontWeight="bold">
                  Download Now
                </Typography>
              </Box>
            </Box>
          </CardActionArea>
        </Card>
      </Grid>
    </Grid>
  );
};

export default HostelGuidelines;