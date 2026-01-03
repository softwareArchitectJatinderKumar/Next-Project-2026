

"use client";
import React, { useEffect, useState, useCallback } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Button,
  Alert,
  Chip,
  Paper,
  Stack,
  Divider,
  Skeleton,
} from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import FileDownloadIcon from "@mui/icons-material/FileDownload"; 
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import SubjectIcon from "@mui/icons-material/Subject";
import BadgeIcon from "@mui/icons-material/Badge";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { StudentIndisciplineAction } from "@/app/actions/StudentIndisciplineAction/StudentIndisciplineAction";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";

interface CaseDetails {
  registerationNo: string;
  name: string;
  caseSubject: string;
  caseEntryDate: string;
}

const StudentIndiscipline = () => {
  const [details, setDetails] = useState<CaseDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();

  // Redux selector with proper typing
  const profile = useSelector((state: ProfileState) => state.profile) as {
    profileData: { studentUid: number }[];
  };
  const studentUid = profile?.profileData?.[0]?.studentUid || null;

  const imgSrc = studentUid
    ? `https://ums.lpu.in/lpuums/Static%20Information/StudentIndisciplineCases/${studentUid}.jpg`
    : null;

  const fetchData = useCallback(async () => {
    if (!session?.user?.token) {
      setError("Authentication required");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await StudentIndisciplineAction();
      
      if (!response) {
        throw new Error("No response from server");
      }

      if (response.status === "success" && response.ApiData) {
        try {
          const tokenParts = String(session.user.token).split("NEXT2121ANG");
          if (tokenParts.length < 2) {
            throw new Error("Invalid token format");
          }

          const decryptedData = decryptDataforResponse(
            response.ApiData,
            tokenParts[1]
          );
          
          const parsed = JSON.parse(decryptedData);
          const payload = Array.isArray(parsed) ? parsed[0] : parsed;
          
          // Validate payload structure
          if (payload && typeof payload === "object") {
            setDetails({
              registerationNo: payload.registerationNo || "N/A",
              name: payload.name || "N/A",
              caseSubject: payload.caseSubject || "No subject provided",
              caseEntryDate: payload.caseEntryDate || "Date not available",
            });
          } else {
            throw new Error("Invalid data structure");
          }
        } catch (parseError) {
          console.error("Data parsing error:", parseError);
          setError("Failed to process case data");
        }
      } else {
        throw new Error(response.message || "Failed to fetch data");
      }
    } catch (err) {
      console.error("Error loading case data:", err);
      setError(
        err instanceof Error 
          ? err.message 
          : "Unable to load indiscipline case details. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  }, [session?.user?.token]);

  useEffect(() => {
    fetchData();
  }, [session?.user?.token]);

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow && imgSrc) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Indiscipline Case - ${details?.name || "Student"}</title>
            <style>
              body { 
                margin: 0; 
                padding: 20px; 
                font-family: Arial, sans-serif; 
              }
              img { 
                max-width: 100%; 
                height: auto; 
                display: block; 
                margin: 0 auto; 
              }
              .header { 
                text-align: center; 
                margin-bottom: 20px; 
                border-bottom: 2px solid #333; 
                padding-bottom: 10px; 
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h2>Indiscipline Case Details</h2>
              <p><strong>Student:</strong> ${details?.name || "N/A"}</p>
              <p><strong>VID:</strong> ${details?.registerationNo || "N/A"}</p>
              <p><strong>Date:</strong> ${details?.caseEntryDate || "N/A"}</p>
            </div>
            <img src="${imgSrc}" alt="Case Document" />
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }
  };

  const handleDownload = () => {
    if (imgSrc) {
      // Open in new tab for browser download
      window.open(imgSrc, '_blank');
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString || dateString === "N/A") return dateString;
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  // Skeleton Loader Component
  const SkeletonLoader = () => (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={0} sx={{ borderRadius: 3, overflow: "hidden" }}>
        {/* Header Skeleton */}
        <Box sx={{ bgcolor: "grey.200", p: 3 }}>
          <Skeleton variant="text" width="60%" height={40} sx={{ mx: 'auto' }} />
          <Skeleton variant="text" width="40%" height={24} sx={{ mx: 'auto', mt: 1 }} />
        </Box>

        {/* Content Skeleton */}
        <CardContent sx={{ p: 4 }}>
          <Grid container spacing={3}>
            {/* Left Card Skeleton */}
            <Grid size={{ xs: 12, md: 8 }}>
              <Card variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Skeleton variant="text" width="40%" height={32} sx={{ mb: 3 }} />
                
                <Stack spacing={2.5}>
                  {/* Registration Number */}
                  <Box>
                    <Skeleton variant="text" width="30%" height={20} sx={{ mb: 1 }} />
                    <Skeleton variant="rounded" width="40%" height={32} />
                  </Box>
                  
                  {/* Student Name */}
                  <Box>
                    <Skeleton variant="text" width="25%" height={20} sx={{ mb: 1 }} />
                    <Skeleton variant="text" width="60%" height={32} />
                  </Box>
                  
                  {/* Divider */}
                  <Skeleton variant="rectangular" width="100%" height={1} />
                  
                  {/* Case Subject */}
                  <Box>
                    <Skeleton variant="text" width="25%" height={20} sx={{ mb: 1 }} />
                    <Skeleton variant="text" width="80%" height={24} />
                  </Box>
                  
                  {/* Case Date */}
                  <Box>
                    <Skeleton variant="text" width="20%" height={20} sx={{ mb: 1 }} />
                    <Skeleton variant="rounded" width="50%" height={32} />
                  </Box>
                </Stack>
              </Card>
            </Grid>

            {/* Right Card Skeleton */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Card variant="outlined" sx={{ p: 3, borderRadius: 2, height: "100%" }}>
                <Skeleton variant="text" width="50%" height={32} sx={{ mb: 3 }} />
                
                <Stack spacing={2}>
                  {/* Download Button Skeleton */}
                  <Skeleton variant="rounded" width="100%" height={48} />
                  
                  {/* Print Button Skeleton */}
                  <Skeleton variant="rounded" width="100%" height={48} />
                </Stack>
                
                {/* Info Alert Skeleton */}
                <Skeleton variant="rounded" width="100%" height={68} sx={{ mt: 3 }} />
              </Card>
            </Grid>
          </Grid>

          {/* Status Banner Skeleton */}
          <Skeleton variant="rounded" width="100%" height={56} sx={{ mt: 4 }} />
        </CardContent>
      </Paper>
    </Container>
  );

  if (loading) {
    return <SkeletonLoader />;
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert 
          severity="error" 
          action={
            <Button color="inherit" size="small" onClick={fetchData}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={0} sx={{ borderRadius: 3, overflow: "hidden" }}>
        {/* Header Section */}
        <Box
          sx={{
            backgroundColor: "primary.main",
            color: "white",
            p: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            Indiscipline Case Record
          </Typography>
          <Typography variant="subtitle1" sx={{ opacity: 0.9, mt: 1 }}>
            Student Disciplinary Information
          </Typography>
        </Box>

        {/* Content Section */}
        <CardContent sx={{ p: 4 }}>
          {details ? (
            <>
              <Grid container spacing={3}>
                {/* Student Information Card */}
                <Grid size={{xs:12,md:8}}>
                  <Card variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}>
                      <PersonIcon color="primary" />
                      Student Information
                    </Typography>
                    
                    <Stack spacing={2.5}>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                          <BadgeIcon fontSize="small" />
                          Registration Number
                        </Typography>
                        <Chip 
                          label={details.registerationNo} 
                          color="primary" 
                          variant="outlined"
                          sx={{ fontWeight: "medium" }}
                        />
                      </Box>
                      
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                          <PersonIcon fontSize="small" />
                          Student Name
                        </Typography>
                        <Typography variant="h6" fontWeight="medium">
                          {details.name}
                        </Typography>
                      </Box>
                      
                      <Divider sx={{ my: 1 }} />
                      
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                          <SubjectIcon fontSize="small" />
                          Case Subject
                        </Typography>
                        <Typography variant="body1" fontWeight="medium" sx={{ color: "warning.dark" }}>
                          {details.caseSubject}
                        </Typography>
                      </Box>
                      
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                          <CalendarTodayIcon fontSize="small" />
                          Case Date
                        </Typography>
                        <Chip 
                          label={formatDate(details.caseEntryDate)} 
                          variant="outlined"
                          color="info"
                          sx={{ fontWeight: "medium" }}
                        />
                      </Box>
                    </Stack>
                  </Card>
                </Grid>

                {/* Action Card */}
                <Grid size={{xs:12,md:4}}>
                  <Card variant="outlined" sx={{ p: 3, borderRadius: 2, height: "100%" }}>
                    <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                      Document Actions
                    </Typography>
                    
                    <Stack spacing={2}>
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<FileDownloadIcon />}
                        onClick={handleDownload}
                        disabled={!imgSrc}
                        fullWidth
                        sx={{ 
                          py: 1.5,
                          borderRadius: 2,
                          boxShadow: 2,
                          "&:hover": {
                            boxShadow: 4,
                          }
                        }}
                      >
                        Download Document
                      </Button>
                      
                      <Button
                        variant="outlined"
                        size="large"
                        startIcon={<PrintIcon />}
                        onClick={handlePrint}
                        disabled={!imgSrc}
                        fullWidth
                        sx={{ py: 1.5, borderRadius: 2 }}
                      >
                        Print Document
                      </Button>
                    </Stack>
                    
                    {!imgSrc && (
                      <Alert severity="info" sx={{ mt: 3 }}>
                        No case document available for this student.
                      </Alert>
                    )}
                  </Card>
                </Grid>
              </Grid>

              {/* Status Banner */}
              <Box sx={{ mt: 4, p: 2, bgcolor: "grey.50", borderRadius: 2, border: 1, borderColor: "grey.200" }}>
                <Typography variant="body2" color="text.secondary" align="center">
                  This case information is confidential and intended for authorized personnel only.
                </Typography>
              </Box>
            </>
          ) : (
            <Alert severity="info" sx={{ mt: 2 }}>
              No indiscipline case records found for this student.
            </Alert>
          )}
        </CardContent>
      </Paper>
    </Container>
  );
};

export default StudentIndiscipline;