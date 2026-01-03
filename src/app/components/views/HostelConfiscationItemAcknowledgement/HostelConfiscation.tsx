"use client";
import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Checkbox,
  Select,
  MenuItem,
  Button,
  FormControl,
  InputLabel,
  Box,
  Modal,
  useMediaQuery,
  useTheme,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useSession } from "next-auth/react";
import { GetStudentDueDetailsAction } from "@/app/actions/HostelConfiscationAcknowledgementAction/GetStudentDueDetailsAction";
import { GetItemDetailsAction } from "@/app/actions/HostelConfiscationAcknowledgementAction/GetItemDetailsAction";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { GetUpdateByStudentAction } from "@/app/actions/HostelConfiscationAcknowledgementAction/GetUpdateByStudentAction";

const acknowledgementOptions = ["Please Select", "Received", "Not Received"];

interface Acknowledgements {
  [key: number]: string;
}

interface CheckedItems {
  [key: number]: boolean;
}

export default function HostelConfiscationAcknowledgement() {
  const { data: session } = useSession();
  const [rows, setRows] = useState<any[]>([]);
  const [acknowledgements, setAcknowledgements] = useState<Acknowledgements>({});
  const [checkedItems, setCheckedItems] = useState<CheckedItems>({});
  const [openModal, setOpenModal] = useState(false);
  const [itemDetails, setItemDetails] = useState<any[]>([]);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
    open: false,
    message: "",
    severity: "success",
  });
  const [loading, setLoading] = useState<boolean>(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    GetStudentDueDetails();
  }, []);

  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCheckboxChange = (id: number) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAcknowledgementChange = (id: number, value: any) => {
    setAcknowledgements((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    const selectedAcknowledgements: Acknowledgements = {};
    let isValid = true;
    let anySelected = false;

    Object.keys(checkedItems).forEach((key) => {
      const id = parseInt(key);
      if (checkedItems[id]) {
        anySelected = true;
        const ack = acknowledgements[id];
        if (!ack || ack === "Please Select") {
          isValid = false;
        } else {
          selectedAcknowledgements[id] = ack;
        }
      }
    });

    if (!anySelected) {
      showSnackbar("Please select at least one item to proceed.", "error");
      return;
    }

    if (!isValid) {
      showSnackbar("Please select a valid acknowledgement for all selected items.", "error");
      return;
    }

    try {
      if (!session || !session.user || !session.user.token) {
        throw new Error("Session or token is missing");
      }

      const splitValue = session.user.token.split("NEXT2121ANG");

      const itemsToSend = Object.entries(selectedAcknowledgements).map(([idStr, receipt]) => ({
        Id: parseInt(idStr),
        ReceiptNo: receipt,
      }));

      const payload = {
        items: itemsToSend,
        VId: 0,
      };

      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      const response = await GetUpdateByStudentAction(Data);

      if (response.message === "Success") {
        showSnackbar("Acknowledgements submitted successfully!", "success");
        handleReset();
        GetStudentDueDetails();
      } else {
        showSnackbar(response.message || "Submission failed.", "error");
        handleReset();
        GetStudentDueDetails();
      }
    } catch (error) {
      console.error("Error submitting acknowledgements:", error);
      showSnackbar("Something went wrong. Please try again.", "error");
    }
  };

  const handleReset = () => {
    setCheckedItems({});
    setAcknowledgements({});
  };

  const handleViewDetails = async (id: number) => {
    const formfields = { Id: id };
    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    }
    const splitValue = session.user.token.split("NEXT2121ANG");
    const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);
    try {
      const response = await GetItemDetailsAction(Data);
      if (response?.status === "success" && response.ApiData) {
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        setItemDetails(JSON.parse(decryptedData));
        setOpenModal(true);
      }
    } catch (error) {
      console.error("Error fetching item details:", error);
    }
  };

  const GetStudentDueDetails = async () => {
    setLoading(true);
    try {
      const response = await GetStudentDueDetailsAction();
      if (response?.status === "success" && response.ApiData) {
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        setRows(JSON.parse(decryptedData));
      } else {
        setRows([]);
      }
    } catch (error) {
      console.error("Error fetching student due details:", error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xl">
      <Box mt={4} sx={{ backgroundColor: theme.palette.background.paper, borderRadius: 2, p: 2, overflowX: "auto" }}>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
            <CircularProgress />
          </Box>
        ) : rows.length === 0 ? (
          <Box textAlign="center" py={4}>
            <Typography variant="body1" color="textSecondary">
              No records found.
            </Typography>
          </Box>
        ) : (
          <Table size={isMobile ? "small" : "medium"}>
            <TableHead>
              <TableRow>
                <TableCell />
                <TableCell>S.No</TableCell>
                <TableCell>Due Amount</TableCell>
                <TableCell>Balance Amount</TableCell>
                <TableCell>Acknowledgement</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <Checkbox checked={checkedItems[row.id] || false} onChange={() => handleCheckboxChange(row.id)} />
                  </TableCell>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{row.dueAmount}</TableCell>
                  <TableCell>{row.balanceAmount}</TableCell>
                  <TableCell>
                    <FormControl fullWidth variant="outlined" size="small">
                      <InputLabel>Acknowledgement</InputLabel>
                      <Select
                        label="Acknowledgement"
                        value={acknowledgements[row.id] || "Please Select"}
                        onChange={(e) => handleAcknowledgementChange(row.id, e.target.value)}
                      >
                        {acknowledgementOptions.map((opt) => (
                          <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell>
                    <Button size="small" onClick={() => handleViewDetails(row.id)}>
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {rows.length > 0 && (
          <Box
            mt={3}
            display="flex"
            justifyContent="center"
            flexWrap="wrap"
            gap={2}
          >
            <Button variant="contained" onClick={handleSubmit}>
              Submit
            </Button>
            <Button variant="outlined" onClick={handleReset}>
              Reset
            </Button>
          </Box>
        )}

      </Box>

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: isMobile ? "90%" : 600,
            bgcolor: "background.paper",
            p: 4,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Confiscated Item Details
          </Typography>
          {itemDetails.length > 0 && (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>S.No</TableCell>
                  <TableCell>Item</TableCell>
                  <TableCell>Model</TableCell>
                  <TableCell>Brand</TableCell>
                  <TableCell>Colour</TableCell>
                  <TableCell>Amount</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {itemDetails.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.item}</TableCell>
                    <TableCell>{item.model}</TableCell>
                    <TableCell>{item.brand}</TableCell>
                    <TableCell>{item.colour}</TableCell>
                    <TableCell>₹{item.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          <Box mt={2} display="flex" justifyContent="flex-end">
            <Button variant="contained" onClick={() => setOpenModal(false)}>
              Close
            </Button>
          </Box>
        </Box>
      </Modal>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}