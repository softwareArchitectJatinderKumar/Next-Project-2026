"use client";
import React, { useEffect, useState } from 'react';
import {
  Typography,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress,
  Box
} from '@mui/material';
import { StudentMakeupAdjustmentAction } from '@/app/actions/StudentMakeupAdjustmentAction/StudentMakeupAdjustmentAction';
import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from '@/app/api/services/auth/Encrptdecrpt';




const StudentMakeupAdjustment: React.FC = () => {
    const { data: session } = useSession();
 
    const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
  
         const response = await StudentMakeupAdjustmentAction();

        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);

          setResults(parsedData);

      } 
      else {
          setError(response?.message || "Failed to fetch data.");
        }
      }
      catch (err: any) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100%">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center">
        {error}
      </Typography>
    );
  }

  return (
    <Box p={3}>
      <TableContainer component={Paper} sx={{ marginTop: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Category</TableCell>
              <TableCell>Scheduled Date</TableCell>
              <TableCell>Lecture Time</TableCell>
              <TableCell>Room No</TableCell>
              <TableCell>Section No</TableCell>
              <TableCell>Group No</TableCell>
              <TableCell>Course Code</TableCell>
              <TableCell>Attendance Type</TableCell>
              <TableCell>Taken By</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {results.map((row, index) => (
              <TableRow key={index} hover>
                <TableCell>{row.category}</TableCell>
                <TableCell>{new Date(row.makeupAdjustmentDate).toLocaleDateString()}</TableCell>
                <TableCell>{row.lectureTime}</TableCell>
                <TableCell>{row.roomNo}</TableCell>
                <TableCell>{row.sectionNo}</TableCell>
                <TableCell>{row.groupNo}</TableCell>
                <TableCell>{row.courseCode}</TableCell>
                <TableCell>{row.attendanceType}</TableCell>
                <TableCell>{row.makeupAdjustmentBy}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default StudentMakeupAdjustment;
