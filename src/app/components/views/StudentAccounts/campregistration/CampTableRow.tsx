import React from "react";
import { TableRow, TableCell, Checkbox, Typography, Chip } from "@mui/material";
import { CalendarMonth } from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import { Camp } from "./Register";

const CampTableRow = React.memo(
  ({ row, index, selecteditems, handleRegister }: { 
    row: Camp; 
    index: number; 
    selecteditems: Set<number>; 
    handleRegister: (id: number) => void 
  }) => {
    const theme = useTheme();
    console.log("Rendering row:", index, "Selected:", selecteditems.has(row.CampId));
    return (
      <TableRow
        key={index}
        sx={{
          bgcolor: selecteditems.has(row.CampId)
            ? theme.palette.secondary.light
            : "inherit",
        }}
      >
        <TableCell
          sx={{
            borderRight: (theme) => `1px solid ${theme.palette.divider}`,
            borderBottomLeftRadius: index === [].length - 1 ? 24 : "inherit",
          }}
        >
          <Checkbox
            checked={selecteditems.has(row.CampId)}
            onChange={() => handleRegister(row.CampId)}
          />
        </TableCell>
        <TableCell sx={{ borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography variant="body2" fontWeight="bold">
            {row.Name.replace(/"/g, "")}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {row.CampDescription}
          </Typography>
        </TableCell>
        <TableCell sx={{ borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Chip
            label={row.CampStartDate}
            size="small"
            sx={{
              borderRadius: 0.5,
              bgcolor: theme.palette.primary.light,
              color: theme.palette.primary.main,
              width: "fit-content",
              fontSize: 11,
            }}
            icon={<CalendarMonth color="inherit" />}
          />
        </TableCell>
        <TableCell sx={{ borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Chip
            label={row.CampEndDate}
            size="small"
            sx={{
              borderRadius: 0.5,
              bgcolor: theme.palette.primary.light,
              color: theme.palette.primary.main,
              width: "fit-content",
              fontSize: 11,
            }}
            icon={<CalendarMonth color="inherit" />}
          />
        </TableCell>
        <TableCell sx={{ borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography textAlign={"center"} variant="body2">
            {row.CampCoach}
          </Typography>
        </TableCell>
        <TableCell sx={{ borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography textAlign={"center"} variant="body2">
            {row.ScholarshipType}
          </Typography>
        </TableCell>
        <TableCell sx={{ borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography textAlign={"center"} variant="body2">
            {row.CampType}
          </Typography>
        </TableCell>
        <TableCell sx={{ borderRight: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography textAlign={"center"} variant="body2">
            {row.EventGameName}
          </Typography>
        </TableCell>
        <TableCell
          sx={{
            borderBottomRightRadius: index === [].length - 1 ? 24 : "inherit",
          }}
        >
          <Chip
            label={row.LastDateRegistration}
            size="small"
            sx={{
              borderRadius: 0.5,
              width: "fit-content",
              fontSize: 11,
            }}
            icon={<CalendarMonth color="inherit" />}
          />
        </TableCell>
      </TableRow>
    );
  },
  (prevProps, nextProps) => {
    // re-render only if selected state for this row changes
    const prevSelected = prevProps.selecteditems.has(prevProps.row.CampId);
    const nextSelected = nextProps.selecteditems.has(nextProps.row.CampId);
    return (
      prevProps.row === nextProps.row && prevSelected === nextSelected
    );
  }
);

export default CampTableRow;
