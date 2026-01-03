'use client'

import { Box,  LinearProgress,  Paper,  Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, useTheme } from "@mui/material";
import React from "react";
import { Camp } from "./Register";
import CampTableRow from "./CampTableRow";

const RegistrationCampTable = ({ selecteditems, setSelectedItems, allCamps,sendingOpen }: { selecteditems: Set<number>, setSelectedItems: React.Dispatch<React.SetStateAction<Set<number>>>, allCamps: Camp[], sendingOpen: boolean }) => {


  const handleRegister = (index: number) => {

    setSelectedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [page, setPage] = React.useState(0);

  console.log( rowsPerPage, page);
  const theme = useTheme();
  return (
    <Paper sx={{ width: "100%", overflow: 'hidden',borderRadius:2,boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}>
       {sendingOpen && <LinearProgress />}
    <TableContainer
      component={Box}
      sx={{
        p: 2,
        bgcolor: "background.paper",
        borderRadius: 2,
        width: "100%",
        minHeight: 400,
        boxShadow: "0 2px 6px rgba(53, 53, 53, 0.1)",
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,

      }}
    >
      <Table>
        <TableHead sx={{ bgcolor: theme.palette.mode === "dark" ? theme.palette.grey.A700 : theme.palette.grey.A200, color: theme.palette.mode == "dark" ? theme.palette.common.white : theme.palette.common.black }}>
          <TableRow sx={{}}>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center", borderTopLeftRadius: 24, }}>Check</TableCell>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center" }}>Camp Name & description</TableCell>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center" }}>Camp Start Date</TableCell>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center" }}>Camp End Date</TableCell>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center" }}>Coach Name</TableCell>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center" }}>Camp Type</TableCell>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center" }}>Camp Scholarship Type</TableCell>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center" }}>Game / Event Name</TableCell>
            <TableCell sx={{ p: 2, color: theme.palette.common.black, fontWeight: "bold", textAlign: "center", borderTopRightRadius: 24, }}>Last Registration Date</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {allCamps.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => (
            <CampTableRow key={i} row={row} index={row.CampId} selecteditems={selecteditems} handleRegister={handleRegister} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    <TablePagination
      rowsPerPageOptions={[5, 10, 25]}
      component="div"
      count={allCamps.length}
      rowsPerPage={rowsPerPage}
      page={page}
      onPageChange={(event, newPage) => {
        setPage(newPage);
      }}
      onRowsPerPageChange={(e) => {
        setRowsPerPage(parseInt(e.target.value, 10)); // 👈 updates rows shown
        setPage(0); // reset to first page
      }}
    />
  </Paper>
)
}
export default RegistrationCampTable;