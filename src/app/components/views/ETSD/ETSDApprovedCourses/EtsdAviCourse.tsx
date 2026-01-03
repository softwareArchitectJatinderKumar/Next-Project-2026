"use client";
import React, {
    useState,
    useEffect,
    useRef,
    useCallback,
    useMemo,
} from "react";
import { styled } from "@mui/material/styles";

import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import { Box, Card,Typography,Grid,TextField,TableContainer,
    Table,
    TableHead,
    TableRow,
    TableBody,
    TablePagination,
    Paper,
    Button,
    Chip,
    IconButton,
    InputAdornment,
    useMediaQuery,
    useTheme,
    Pagination,
    PaginationItem,
    Collapse,
    List,
    ListItem,
    ListItemText,
    Divider,
    Alert,
    Snackbar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions
} from '@mui/material';
import SearchIcon from "@mui/icons-material/Search";
import { useSession } from "next-auth/react";
import ChildCard from "@/app/components/shared/ChildCard";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { IconDownload } from "@tabler/icons-react";
 
import { EtsdCourse } from "@/app/api/interfaces/etsd/EtsdCourse.interface";
 

interface EtsdAvailableCourse {
    filteredRows: EtsdCourse[];
    handleRegister: (ETSDID: number, CourseID: number) => void;
    page: number;
    rowsPerPage: number;
}

interface mobileCardItemProps {
    label: string;
    value?: string;
    children?: React.ReactNode;
}

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(odd)": {
        backgroundColor: theme.palette.action.hover,
    },
    "&:last-child td, &:last-child th": {
        border: 0,
    },
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        fontSize: 16,
        fontWeight: "bold",
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
    },
}));

const MobileCardItem = ({ label, value, children }: mobileCardItemProps) => (
    <Box sx={{ mb: 1 }}>
        <Typography variant="subtitle2" color="text.secondary">
            {label}
        </Typography>
        {children || (
            <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                {value || 'Not available'}
            </Typography>
        )}
    </Box>
);

const EtsdAviCourse = React.memo(({ filteredRows, handleRegister, rowsPerPage, page }: EtsdAvailableCourse) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [expandedRow, setExpandedRow] = useState<number | null>(null);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [showError, setShowError] = useState<boolean>(false);
    const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});
    const [confirmDialogRow, setConfirmDialogRow] = useState<number | null>(null);
    const toggleExpandRow = (index: number) => {
        setExpandedRow((prev) => (prev === index ? null : index));
    }
    const handleDownload = (fileUrl: string) => {
        try {
            setLoadingStates((prev) => ({
                ...prev,
                [`download-${fileUrl}`]: true,
            }));
            const fileName = fileUrl.split("/").pop() || "file";
             const directUrl = `https://files.lpu.in/umsweb/ETSD/${fileName}`;
            const link = document.createElement("a");
           // link.href = fileUrl;
             link.href = directUrl;
              link.target = "_blank";
            link.download = fileUrl.split("/").pop() || "file";
          //  alert(fileUrl);
          //  alert(link);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setLoadingStates((prev) => ({
                ...prev,
                [`download-${fileUrl}`]: false,
            }));
        } catch (error) {
            setLoadingStates((prev) => ({
                ...prev,
                [`download-${fileUrl}`]: false,
            }));
            setErrorMessage("An error occurred while downloading the file. Please try again.");
            setShowError(true);
        }
    };
    
    const handleCloseError = () => {
        setShowError(false);
    }
    const handleRegisterWithErrorHandling = (ETSDID: number, CourseID: number) => {
        try {
            handleRegister(ETSDID, CourseID);
        } catch (error) {
            setErrorMessage("An error occurred while registering. Please try again.");
            setShowError(true);
        }
    };

    if (!filteredRows || filteredRows.length === 0) {
        return (
            <Box sx={{ p: 2 }}>
                <Alert severity="info">No courses available at this time.</Alert>
            </Box>
        );
    }

    return (
        <>
            <Snackbar
                open={showError}
                autoHideDuration={6000}
                onClose={handleCloseError}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseError} severity="error">
                    {errorMessage}
                </Alert>
            </Snackbar>

            {/* Desktop view */}
            {!isMobile && (
                <Box sx={{ width: '100%' }}>
                    {/* MUI v7 uses auto layout by default, so we control the table display differently */}
                    <Box sx={{ maxWidth: '100%', overflowX: 'auto' }}>
                        <Table sx={{ width: '100%' }} size="small">
                            <TableHead>
                                <TableRow>
                                    <StyledTableCell width="1%">#</StyledTableCell>
                                    <StyledTableCell width="30%">Group</StyledTableCell>
                                    <StyledTableCell width="30%">Course Name</StyledTableCell>
                                    <StyledTableCell width="8%">Fee</StyledTableCell>
                                    <StyledTableCell width="15%">Skill Sector</StyledTableCell>
                                    <StyledTableCell width="5%">Duration</StyledTableCell>
                                    <StyledTableCell width="15%">Trainer</StyledTableCell>
                                    <StyledTableCell width="1%">Syllabus</StyledTableCell>
                                    <StyledTableCell width="1%">Bio</StyledTableCell>
                                    <StyledTableCell width="5%">Action</StyledTableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredRows
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((row, index) => (
                                        <StyledTableRow key={index}>
                                            <StyledTableCell>{page * rowsPerPage + index + 1}</StyledTableCell>
                                            <StyledTableCell sx={{ maxWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {row.groupName || 'N/A'}
                                            </StyledTableCell>
                                            <StyledTableCell sx={{ maxWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {row.courseName || 'N/A'}
                                            </StyledTableCell>
                                            <StyledTableCell>{row.courseFee || 'N/A'}</StyledTableCell>
                                            <StyledTableCell sx={{ maxWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {row.specificSkillSector || 'N/A'}
                                            </StyledTableCell>
                                            <StyledTableCell>{row.courseDuration || 'N/A'}</StyledTableCell>
                                            <StyledTableCell sx={{ maxWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {row.nameofPromoterOrTrainee || 'N/A'}
                                            </StyledTableCell>
                                            <StyledTableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDownload(row.courseSyllabus)}
                                                    disabled={!row.courseSyllabus || loadingStates[`download-${row.courseSyllabus}`]}
                                                >
                                                    <IconDownload className={`${row.courseSyllabus ? 'text-blue-500' : 'text-gray-300'} cursor-pointer`} />
                                                </IconButton>
                                            </StyledTableCell>
                                            <StyledTableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDownload(row.trainerBioData)}
                                                    disabled={!row.trainerBioData || loadingStates[`download-${row.trainerBioData}`]}
                                                >
                                                    <IconDownload className={`${row.trainerBioData ? 'text-blue-500' : 'text-gray-300'} cursor-pointer`} />
                                                </IconButton>
                                            </StyledTableCell>
                                            <StyledTableCell>

                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    onClick={() => setConfirmDialogRow(index)}
                                                    size="small"
                                                >
                                                    Register
                                                </Button>

                                                {/* Confirmation Dialog */}
                                                <Dialog
                                                    open={confirmDialogRow === index}
                                                    onClose={() => setConfirmDialogRow(null)}
                                                    aria-labelledby={`confirm-registration-dialog-${index}`}
                                                    BackdropProps={{
                                                        style: { backgroundColor: 'rgba(0, 0, 0, 0.5)' }
                                                    }}
                                                >
                                                    <DialogTitle id={`confirm-registration-dialog-${index}`}>
                                                        Confirm Registration
                                                    </DialogTitle>
                                                    <DialogContent>
                                                        <DialogContentText>
                                                            Are you sure you want to register for "{row.courseName}" course?
                                                        </DialogContentText>
                                                    </DialogContent>
                                                    <DialogActions>
                                                        <Button onClick={() => setConfirmDialogRow(null)} color="primary">
                                                            Cancel
                                                        </Button>
                                                        <Button
                                                            onClick={() => {
                                                                setConfirmDialogRow(null);
                                                                handleRegisterWithErrorHandling(row.etsdid, row.courseID);
                                                            }}
                                                            color="primary"
                                                            variant="contained"
                                                            autoFocus
                                                        >
                                                            Confirm
                                                        </Button>
                                                    </DialogActions>
                                                </Dialog>

                                            </StyledTableCell>
                                        </StyledTableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </Box>
                </Box>
            )}

            {/* Mobile view */}

            {isMobile && (
                <List sx={{ width: '100%', bgcolor: 'background.paper', mb: 2 }}>
                    {filteredRows
                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        .map((row, index) => (
                            <Paper key={index} sx={{ mb: 2, p: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="subtitle1" fontWeight="bold" noWrap sx={{ maxWidth: '80%' }}>
                                        {row.courseName || 'Unnamed Course'}
                                    </Typography>
                                    <IconButton
                                        onClick={() => toggleExpandRow(index)}
                                        size="small"
                                    >
                                        {expandedRow === index ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                                    </IconButton>
                                </Box>

                                <MobileCardItem label="Group" value={row.groupName} />
                                <MobileCardItem label="Fee" value={row.courseFee} />

                                <Collapse in={expandedRow === index} timeout="auto" unmountOnExit>
                                    <Box sx={{ pt: 2 }}>
                                        <MobileCardItem label="Skill Sector" value={row.specificSkillSector} />
                                        <MobileCardItem label="Duration" value={row.courseDuration} />
                                        <MobileCardItem label="Trainer" value={row.nameofPromoterOrTrainee} />

                                        <Box sx={{ display: 'flex', mt: 2, gap: 2 }}>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                startIcon={<FileDownloadIcon />}
                                                onClick={() => handleDownload(row.courseSyllabus)}
                                                disabled={!row.courseSyllabus || loadingStates[`download-${row.courseSyllabus}`]}
                                            >
                                                Syllabus
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                startIcon={<FileDownloadIcon />}
                                                onClick={() => handleDownload(row.trainerBioData)}
                                                disabled={!row.trainerBioData || loadingStates[`download-${row.trainerBioData}`]}
                                            >
                                                Bio
                                            </Button>
                                        </Box>
                                    </Box>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        size="small"
                                        onClick={() => setConfirmDialogRow(index + page * rowsPerPage)}
                                        sx={{ mt: 1 }}
                                    >
                                        Register
                                    </Button>

                                    <Dialog
                                        open={confirmDialogRow === index + page * rowsPerPage}
                                        onClose={() => setConfirmDialogRow(null)}
                                        aria-labelledby={`confirm-mobile-registration-${index}`}
                                        slotProps={{
                                            backdrop: {
                                                style: { backgroundColor: 'rgba(0, 0, 0, 0.5)' }
                                            }
                                        }}
                                    >
                                        <DialogTitle id={`confirm-mobile-registration-${index}`}>
                                            Confirm Registration
                                        </DialogTitle>
                                        <DialogContent>
                                            <DialogContentText>
                                                Are you sure you want to register for "{row.courseName}" course?
                                            </DialogContentText>
                                        </DialogContent>
                                        <DialogActions>
                                            <Button onClick={() => setConfirmDialogRow(null)} color="primary">
                                                Cancel
                                            </Button>
                                            <Button
                                                onClick={() => {
                                                    setConfirmDialogRow(null);
                                                    handleRegisterWithErrorHandling(row.etsdid, row.courseID);
                                                }}
                                                color="primary"
                                                variant="contained"
                                                autoFocus
                                            >
                                                Confirm
                                            </Button>
                                        </DialogActions>
                                    </Dialog>
                                </Collapse>
                            </Paper>
                        ))}
                </List>
            )}
        </>
    )
});

export default EtsdAviCourse;
