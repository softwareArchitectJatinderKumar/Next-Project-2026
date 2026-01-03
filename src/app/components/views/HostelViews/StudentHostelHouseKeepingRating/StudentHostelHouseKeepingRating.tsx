
"use client";
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Rating,
  Button,
  Paper,
  Skeleton,
  Snackbar,
  Alert,
} from "@mui/material";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { GetCallapiActionAction } from "@/app/actions/Hostel/HostelMutualShiftingAction/GetCallapiAction";

interface RatingRow {
  id: number;
  cleaningDate: string;
  roomNo: string;
  rating: number | null;
  submitted: boolean;
  loading?: boolean;
}

export default function HostelHousekeepingRating() {
  const [rows, setRows] = useState<RatingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "info",
  });

  const { data: session } = useSession();

  useEffect(() => {
    GetHouseKeepingRatingbyStudent();
  }, []);

  const showSnack = (message: string, severity: "success" | "error" | "info") => {
    setSnack({ open: true, message, severity });
  };

  const GetHouseKeepingRatingbyStudent = async () => {
    setLoading(true);
    try {
      const payload = {
        routeKey: "hostel.GetHouseKeepingRating",
        method: "Post",
        body: {},
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetCallapiActionAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);

        if (!parsedData || parsedData.length === 0) {
          // No data
          setRows([]);
          showSnack("No housekeeping rating available for today.", "info");
        } else {
          const formattedRows = parsedData.map((item: any, index: number) => ({
            id: item.taskid ?? index + 1,
            cleaningDate: item.cleaningDate,
            roomNo: item.roomNo,
            rating: null,
            submitted: false,
            loading: false,
          }));
          setRows(formattedRows);
        }
      } else {
        showSnack("Failed to fetch data!", "error");
      }
    } catch (error) {
      console.error("Error fetching Student Info:", error);
      showSnack("Something went wrong while fetching data.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRatingChange = (id: number, newValue: number | null) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, rating: newValue } : row))
    );
  };

  const handleSubmitRow = async (row: RatingRow) => {
    if (row.rating === null) {
      showSnack("Please select a rating before submitting!", "info");
      return;
    }

    setRows((prev) =>
      prev.map((r) => (r.id === row.id ? { ...r, loading: true } : r))
    );

    try {
      const payload = {
        routeKey: "hostel.GetSaveHostelHouseKeepingRating",
        method: "Post",
        body: {
          Taskid: row.id,
          CleaningDate: row.cleaningDate,
          RoomNo: row.roomNo,
          Rating: row.rating,
        },
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetCallapiActionAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);

        showSnack(
          `Rating for Room ${row.roomNo} submitted successfully!`,
          "success"
        );

        setRows((prev) =>
          prev.map((r) =>
            r.id === row.id ? { ...r, submitted: true, loading: false } : r
          )
        );
      } else {
        showSnack("Failed to submit rating!", "error");
        setRows((prev) =>
          prev.map((r) => (r.id === row.id ? { ...r, loading: false } : r))
        );
      }
    } catch (error) {
      console.error("Error submitting rating:", error);
      showSnack("Error submitting rating. Please try again.", "error");
      setRows((prev) =>
        prev.map((r) => (r.id === row.id ? { ...r, loading: false } : r))
      );
    }
  };

  return (
    <Box>

      <Paper elevation={3} sx={{ borderRadius: 3, overflow: "hidden" }}>
        {loading ? (
          <>
            {[1, 2, 3].map((i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: 2,
                }}
              >
                <Skeleton variant="text" width="20%" height={30} />
                <Skeleton variant="text" width="15%" height={30} />
                <Skeleton variant="rectangular" width="40%" height={40} />
                <Skeleton variant="rectangular" width={90} height={36} />
              </Box>
            ))}
          </>
        ) : rows.length === 0 ? (
          <Box sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h6" color="text.secondary">
              No housekeeping rating available .
            </Typography>
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Cleaning Date</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Room No</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Rating</TableCell>
                <TableCell sx={{ fontWeight: "bold", textAlign: "center" }}>
                  Action
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.cleaningDate}</TableCell>
                  <TableCell>{row.roomNo}</TableCell>
                  <TableCell>
                    <Rating
                      value={row.rating}
                      onChange={(e, newValue) =>
                        handleRatingChange(row.id, newValue)
                      }
                      size="large"
                      disabled={row.submitted || row.loading}
                    />
                  </TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    <Button
                      variant="contained"
                      color={row.submitted ? "success" : "primary"}
                      disabled={row.submitted || row.loading}
                      onClick={() => handleSubmitRow(row)}
                      sx={{
                        borderRadius: 2,
                        px: 3,
                        textTransform: "none",
                      }}
                    >
                      {row.loading
                        ? "Submitting..."
                        : row.submitted
                        ? "Submitted"
                        : "Submit"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnack({ ...snack, open: false })}
          severity={snack.severity}
          sx={{ width: "100%" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
