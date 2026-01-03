"use client";
import React, { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Skeleton,
} from "@mui/material";
import { getCentralDakTrackingAction } from "@/app/actions/Cms/getCentralDakTrackingAction";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { useFormik } from "formik";
import * as Yup from "yup";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";

const BCrumb = [
  { to: "/dashboard", title: "Home" },
  { title: "Dak Tracking" },
];

const validationSchema = Yup.object({
  searchTerm: Yup.string().trim().required("Search term is required"),
});

const CentralDakTracking = () => {
  const { data: session } = useSession();
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      searchType: "Name",
      searchTerm: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setError(null);
      setResults([]);

      try {
        const formfields = {
          Name: values.searchType === "Name" ? values.searchTerm : "",
          ReceiptNo: values.searchType === "ReceiptNo" ? values.searchTerm : "",
        };

        if (!session?.user?.token) {
          showSnackbar("Session or token is missing", "error");
          return;
        }

        const splitValue = session.user.token.split("NEXT2121ANG"); 
        const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);


        const response = await getCentralDakTrackingAction(Data);

        if (response?.status === "success" && response.ApiData) {
          const splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);

          setResults(parsedData);
        } else {
          setError(response?.message || "No results found.");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
      }
    },
    onReset: () => {
      setResults([]);
      setError(null);
    },
  });

  return (
    <Box>
      <Breadcrumb title="Track Incoming Mail" items={BCrumb} />

      {/* Search Form */}
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
        <form onSubmit={formik.handleSubmit} onReset={formik.handleReset}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
            }}
          >
            {/* Search Type */}
            <FormControl sx={{ minWidth: 190 }}>
              <InputLabel id="search-type-label">Search By</InputLabel>
              <Select
                labelId="search-type-label"
                id="searchType"
                name="searchType"
                value={formik.values.searchType}
                onChange={(e) => {
                  formik.handleChange(e);
                  formik.setFieldValue("searchTerm", ""); // reset term when type changes
                }}
              >
                <MenuItem value="Name">Name</MenuItem>
                <MenuItem value="ReceiptNo">Receipt No</MenuItem>
              </Select>
            </FormControl>

            {/* Search Term */}
            <TextField
              fullWidth
              id="searchTerm"
              name="searchTerm"
              label="Search Term"
              value={formik.values.searchTerm}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter search term"
              error={
                formik.touched.searchTerm && Boolean(formik.errors.searchTerm)
              }
              helperText={formik.touched.searchTerm && formik.errors.searchTerm}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  formik.handleSubmit();
                }
              }}
            />
          </Box>

          {/* Action Buttons */}
          <Box
            sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 2 }}
          >
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading}
            >
              {loading ? "Searching..." : "Search"}
            </Button>
            <Button type="reset" variant="outlined" color="secondary">
              Reset
            </Button>
          </Box>
        </form>
      </Paper>


      {/* Results Table */}
      <Paper sx={{ overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Diary No</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Postage Receipt No</TableCell>
              <TableCell>Status Date 1</TableCell>
              <TableCell>Mail Location 1</TableCell>
              <TableCell>Mail Location 2</TableCell>
              <TableCell>Status Date 2</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              // Skeleton rows while loading
              [...Array(3)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton variant="text" width={80} /></TableCell>
                  <TableCell><Skeleton variant="text" width={120} /></TableCell>
                  <TableCell><Skeleton variant="text" width={100} /></TableCell>
                  <TableCell><Skeleton variant="text" width={100} /></TableCell>
                  <TableCell><Skeleton variant="text" width={140} /></TableCell>
                  <TableCell><Skeleton variant="text" width={140} /></TableCell>
                  <TableCell><Skeleton variant="text" width={100} /></TableCell>
                </TableRow>
              ))
            ) : results.length > 0 ? (
              results.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{row.diaryNo}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.postageReceiptNo}</TableCell>
                  <TableCell>{row.statusDate1}</TableCell>
                  <TableCell>{row.mailLocation1}</TableCell>
                  <TableCell>{row.mailLocation2}</TableCell>
                  <TableCell>{row.statusDate2}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  {formik.values.searchTerm
                    ? "No records found."
                    : "Please enter a search term to begin."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default CentralDakTracking;
function showSnackbar(arg0: string, arg1: string) {
  throw new Error("Function not implemented.");
}

