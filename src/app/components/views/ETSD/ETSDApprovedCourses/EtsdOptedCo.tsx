import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, Grid, Chip, Button, Alert, Snackbar } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import BusinessIcon from '@mui/icons-material/Business';
import SchoolIcon from '@mui/icons-material/School';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import WorkIcon from '@mui/icons-material/Work';
import { EtsdCourse } from '@/app/api/interfaces/etsd/EtsdCourse.interface';
 

interface EtsdOptedCoursesProps {
    filteredRows: EtsdCourse[];
}

const EtsdOptedCo: React.FC<EtsdOptedCoursesProps> = ({ filteredRows }) => {
    const [error, setError] = useState<string | null>(null);

    const handleDownload = (fileUrl: string | undefined) => {
        try {
            if (!fileUrl) {
                throw new Error("File URL is missing");
            }
            const fileName = fileUrl.split("/").pop() || "file";
             const directUrl = `https://files.lpu.in/umsweb/ETSD/${fileName}`;
            const link = document.createElement("a");
          //  link.href = fileUrl;
           link.href = directUrl;
             link.target = "_blank";
            link.download = fileUrl.split("/").pop() || "file";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error("Download error:", err);
            setError(err instanceof Error ? err.message : "Failed to download file");
            setTimeout(() => setError(null), 5000);
        }
    };

    if (!filteredRows || filteredRows.length === 0) {
        return (
            <Box sx={{ py: 2 }}>
                <Alert severity="info">No courses available</Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ py: 2 }}>
            {/* Error notification */}
            <Snackbar
                open={!!error}
                autoHideDuration={5000}
                onClose={() => setError(null)}
            >
                <Alert severity="error" onClose={() => setError(null)}>
                    {error}
                </Alert>
            </Snackbar>

            <Grid container spacing={2}>
                {filteredRows.map((course, idx) => (
                    <Grid key={idx}>
                        <Card
                            elevation={3}
                            sx={{
                                height: '100%',
                                width: '21rem',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: '0.3s',
                                '&:hover': {
                                    transform: 'translateY(-5px)',
                                    boxShadow: 6,
                                },
                                padding: 0,

                            }}
                        >
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography variant="h6" component="div" gutterBottom>
                                    {course.courseName || 'Untitled Course'}
                                </Typography>

                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <BusinessIcon fontSize="small" color="primary" sx={{ mr: 1 }} />
                                    <Typography variant="body2" color="text.secondary">
                                        {course.groupName || 'No group specified'}
                                    </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <SchoolIcon fontSize="small" color="primary" sx={{ mr: 1 }} />
                                    <Typography variant="body2" color="text.secondary">
                                        Trainer: {course.nameofPromoterOrTrainee || 'Not specified'}
                                    </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <CalendarTodayIcon fontSize="small" color="primary" sx={{ mr: 1 }} />
                                    <Typography variant="body2" color="text.secondary">
                                        Duration: {course.courseDuration || 'Not specified'}
                                    </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <MonetizationOnIcon fontSize="small" color="primary" sx={{ mr: 1 }} />
                                    <Typography variant="body2" color="text.secondary">
                                        Fee: {course.courseFee ? `₹${course.courseFee}` : 'Not specified'}
                                    </Typography>
                                </Box>

                                <Box sx={{ mt: 2, mb: 1 }}>
                                    {course.skillSetName && (
                                        <Chip
                                            icon={<WorkIcon fontSize="small" />}
                                            label={course.skillSetName}
                                            size="small"
                                            color="primary"
                                            variant="outlined"
                                        />
                                    )}
                                </Box>

                                <Box sx={{ mt: 2 }}>
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        color="primary"
                                        sx={{ mr: 1, mb: 1 }}
                                        onClick={() => handleDownload(course.courseSyllabus)}
                                        disabled={!course.courseSyllabus}
                                    >
                                        View Syllabus
                                    </Button>
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        color="secondary"
                                        sx={{ mb: 1 }}
                                        onClick={() => handleDownload(course.trainerBioData)}
                                        disabled={!course.trainerBioData}
                                    >
                                        Trainer Profile
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default EtsdOptedCo;