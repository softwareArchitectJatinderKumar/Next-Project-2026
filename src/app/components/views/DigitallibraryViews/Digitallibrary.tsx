

"use client";
import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
} from "react";
import { styled, useTheme } from "@mui/material/styles";
import Table from "@mui/material/Table";
import Grid from "@mui/material/Grid";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  TextField,
  Typography,
  TablePagination,
  Box,
  InputAdornment,
  Pagination,
  PaginationItem,
  Dialog,
  DialogTitle,
  DialogContent,
  Badge,
  Chip,
  Card,
  Button,
  useMediaQuery,
  Divider,
  CircularProgress,
  IconButton,

} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";


import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "../../../api/services/auth/Encrptdecrpt";
import ChildCard from "@/app/components/shared/ChildCard";
import SortTwoToneIcon from '@mui/icons-material/SortTwoTone';
import { getDigitalLibraryAction } from "@/app/actions/digitalLibraryAction/getDigitalLibraryAction";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
    icon: "ic:baseline-home"
  },
  {
    title: "Digital Library",
  },
];

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontSize: 12,
    fontWeight: "bold",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 12,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({

  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function DigitalLibrary({ onDataFetched }: any) {
  const [data, setData] = useState([]);
  const [rows, setRows] = useState<any[]>([]);
  const isDataFetched = useRef(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [parsedData, setParsedData] = useState<any[]>([]);
  const theme = useTheme();
  const isCompact = useMediaQuery(theme.breakpoints.down("lg"));
  const mobileContainerRef = useRef<HTMLDivElement>(null);

  // PDF Modal state
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>("");

  useEffect(() => {
    const fetchPlacementData = async () => {
      if (isDataFetched.current) return;
 
      try {
        setLoading(true);

        if (!session?.user?.token) {
          throw new Error("Token is undefined");
        }
        else {
          const formfields = {
            VId: 0,
          };
          let splitValue = session.user.token.split("NEXT2121ANG");
          const credentialsJson = JSON.stringify(formfields);

          // Encrypt the data
          const { Data } = encryptData(credentialsJson, splitValue[1]);

          const response = await getDigitalLibraryAction(Data);

          if (response.status === "success") {
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(
              response.ApiData,
              splitValue[1]
            );

            const parsed = JSON.parse(decryptedData);
            // console.log("library",parsed)
            setRows(parsed);
            setParsedData(parsed);
            onDataFetched(parsed);
          } else {
            setError(response.message);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
        isDataFetched.current = true;
      }
    };
if(session?.user?.token)
{
    fetchPlacementData();
}
  }, [session?.user?.token]);

  // PDF View functions
  const openPdfModal = (fileName: string, event?: any) => {
    if (event) {
      event.preventDefault();
    }
    const fileUrl = `https://ums.lpu.in/lpuums/umsweb/DigitalLibrary/PDF/${encodeURIComponent(fileName)}`;
    setSelectedFile(fileUrl);
    setSelectedFileName(fileName);
    setIsOpen(true);
  };

  const closePdfModal = () => {
    setIsOpen(false);
    setSelectedFile(null);
    setSelectedFileName("");
  };


  const handleChangePage = (event: any, newPage: any) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: any) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const [selectedCategory, setSelectedCategory] = useState("");

  //search box filter
  const filteredRows = useMemo(() => {
    if (!rows.length) return [];

    return rows.filter((row) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch = Object.values(row).some((value) =>
        value ? String(value).toLowerCase().includes(searchText) : false
      );

      const matchesCategory =
        !selectedCategory ||
        (row.subject && row.subject.includes(selectedCategory));

      return matchesSearch && matchesCategory;
    });
  }, [rows, search, selectedCategory]);

  useEffect(() => {
    setPage(0);
    setRows(parsedData);
  }, [search, selectedCategory, parsedData]);

  //category count & chip color
  const categoryCounts: { [key: string]: number } = {};
  const categoryColors: { [key: string]: string } = {};

  categoryCounts["ALL"] = parsedData.length || rows.length;
  categoryColors["ALL"] = "primary";

  // const color = ["primary", "secondary", "success", "error", "warning", "info"];
  const color = ["primary"];
  let colorIndex = 1;

  if (parsedData && Array.isArray(parsedData)) {
    parsedData.forEach((row) => {
      if (row.subject) {
        const match = row.subject.match(/\(((.*?))\)$/);
        const category = match ? match[1].trim() : row.subject.trim();
        if (category) {
          categoryCounts[category] = (categoryCounts[category] || 0) + 1;
          if (!categoryColors[category]) {
            categoryColors[category] = color[colorIndex % color.length];
            colorIndex++;
          }
        }
      }
    });
  }

  const [updateKey, setUpdateKey] = useState(0);

  const handleChipClick = (category: string) => {
    if (category === "ALL") {
      setSelectedCategory("");
    } else {
      setSelectedCategory((prevCategory) =>
        prevCategory === category ? "" : category
      );
      setUpdateKey((prevKey) => prevKey + 1);
    }
  };

  //sorting and pagination
  const sortedCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 23);

  const [gotoPage, setGotoPage] = useState("");
  const handleGotoPage = () => {
    let newPage = parseInt(gotoPage, 10) - 1;
    if (
      newPage >= 0 &&
      newPage < Math.ceil(filteredRows.length / rowsPerPage)
    ) {
      setPage(newPage);
    } else {
      setPage(0);
    }
  };

  return (
    <>
      <Breadcrumb title="Digital Library" items={BCrumb} titleIcon="mdi:library" />

      {loading ? (
        <Card sx={{ alignItems: "center", justifyContent: "center", display: "flex", minHeight: "50vh" }}>
          <CircularProgress />
        </Card>
      ) : isCompact ? (
        <Card>
          <Box>
            <Box p={2}>
              <Grid container spacing={2}>
                {sortedCategories.map(([category, count]) => (
                  <Grid key={category}>
                    <Badge
                      max={100000}
                      badgeContent={count}
                      color={
                        categoryColors[category] as
                        | "primary"
                        | "secondary"
                        | "success"
                        | "error"
                        | "warning"
                        | "info"
                        | "default"
                      }
                    >
                      <Chip
                        label={category}
                        onClick={() => handleChipClick(category)}
                        sx={{
                          p: 2,
                          minWidth: 100,
                          height: 35,
                          backgroundColor:
                            selectedCategory === category
                              ? `${categoryColors[category]}.main`
                              : `${categoryColors[category]}.light`,
                          color: selectedCategory === category ? "white" : "",
                          fontWeight: "bold",
                          cursor: "pointer",
                          "&:hover": {
                            backgroundColor: categoryColors[category]
                              ? `${categoryColors[category]}.dark`
                              : "grey",
                            color: "white",
                          },
                        }}
                      />
                    </Badge>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <ChildCard>
              <Grid container justifyContent="flex-end" marginBottom={2}>
                <TextField
                  label="Search"
                  variant="outlined"
                  sx={{ width: 300, mr: 0 }}
                  value={search}
                  onChange={(e) => setSearch(e.target.value.trim())}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {filteredRows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row, index) => (
                  <React.Fragment key={index}>
                    <Box sx={{ display: "flex", alignItems: "center", margin: "10px 0", width: "98%", padding: "7px" }}>
                      <Card sx={{
                        cursor: "default",
                        borderLeft: `2px solid ${theme.palette.primary.main}`,
                        display: "flex",
                        flexDirection: "column",
                        boxShadow: "none",
                        borderRadius: 0,
                        padding: 1,
                        wordBreak: "break-word",
                        width: "100%",
                      }}>
                        <Box sx={{ display: "flex", flexDirection: "column" }}>


                          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography><b>Author:</b> {row.author}</Typography>
                            <Typography><b>Year:</b> {row.year}</Typography>
                          </Box>

                          <Typography><b>Subject:</b> {row.subject}</Typography>

                          <Typography><b>Topic:</b> {row.topic}</Typography>

                          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography><b>Supervisor:</b> {row.supervisor}</Typography>
                            <Typography><b>Type:</b> {row.type}</Typography>
                          </Box>

                          <Box>
                            <b>File:</b>
                            <Button
                              onClick={(e) => openPdfModal(row.fileName, e)}
                              className="text-blue-500 underline cursor-pointer ml-1"
                              size="small"
                            >
                              {/* <RemoveRedEyeIcon  sx={{ fontSize: 60, color: "#9e9e9e", mb: 2 }} /> */}
                              <RemoveRedEyeIcon
                                sx={{
                                  fontSize: { xs: 16, sm: 20, md: 24 }, // Responsive sizes
                                  color: "#9e9e9e",

                                }}
                              />
                            </Button>
                          </Box>
                        </Box>
                      </Card>
                    </Box>
                    {index !== sortedCategories.length - 1 && <Divider />}
                  </React.Fragment>
                ))}

              <Grid container justifyContent="flex-start" mx={1} my={2}>
                <Typography>
                  Showing :{" "}
                  {filteredRows.length === 0 ? 0 : page * rowsPerPage + 1} -{" "}
                  {Math.min((page + 1) * rowsPerPage, filteredRows.length)}{" "}
                  Records {filteredRows.length}
                </Typography>
              </Grid>

              <Grid container justifyContent="flex-end" my={-2}>
                <TablePagination
                  rowsPerPageOptions={[10, 15, 20]}
                  component="div"
                  count={filteredRows.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </Grid>

              <Grid container justifyContent={{ lg: "flex-end" }} alignItems="end" my={6}>
                <Grid>
                  <TextField
                    label="GoPage"
                    placeholder="Go to Page"
                    variant="outlined"
                    size="small"
                    value={gotoPage}
                    onChange={(e) => setGotoPage(e.target.value.trim())}
                    type="number"
                    inputProps={{
                      min: 1,
                      max: Math.ceil(filteredRows.length / rowsPerPage),
                    }}
                    sx={{ width: 100, borderRadius: 4 }}
                  />
                  <Button
                    variant="contained"
                    sx={{ ml: 1 }}
                    onClick={handleGotoPage}
                  >
                    Go
                  </Button>
                </Grid>
              </Grid>

              <Grid container justifyContent="center" my={3}>
                <Pagination
                  count={Math.ceil(filteredRows.length / rowsPerPage)}
                  page={page + 1}
                  onChange={(event, value) => setPage(value - 1)}
                  color="primary"
                  showFirstButton
                  showLastButton
                  renderItem={(item) => <PaginationItem {...item} />}
                />
              </Grid>
            </ChildCard>
          </Box>
        </Card>
      ) : (
        <Card>
          <div>
            <Box py={2}>
              <Grid size={{ lg: 8, xs: 12, sm: 6 }} my={2} py={2}>
                <Box display="flex">
                  <SortTwoToneIcon />
                  <Typography
                    variant="h4"
                  >
                    Categories
                  </Typography>
                </Box>
                <hr />
                <Typography variant="caption">filter data by categories below </Typography>
              </Grid>

              <Grid container spacing={2}>
                {sortedCategories.map(([category, count]) => (
                  <Grid key={category}>
                    <Badge
                      max={100000}
                      badgeContent={count}
                      color={
                        categoryColors[category] as
                        | "primary"
                        | "secondary"
                        | "success"
                        | "error"
                        | "warning"
                        | "info"
                        | "default"
                      }
                    >
                      <Chip
                        label={category}
                        onClick={() => handleChipClick(category)}
                        sx={{
                          px: 3,
                          minWidth: "100px",
                          height: "35px",
                          backgroundColor:
                            selectedCategory === category
                              ? `${categoryColors[category]}.main`
                              : `${categoryColors[category]}.light`,
                          color: selectedCategory === category ? "white" : "",
                          fontWeight: "bold",
                          cursor: "pointer",
                          "&:hover": {
                            backgroundColor: categoryColors[category]
                              ? `${categoryColors[category]}.dark`
                              : "grey",
                            color: "white",
                          },
                        }}
                      />
                    </Badge>
                  </Grid>
                ))}
              </Grid>
            </Box>
            <ChildCard>
              <Box >
                <Box display="flex" gap={1}>
                  <AutoStoriesIcon />
                  <Typography variant="h5" >Digital Books</Typography>
                </Box>
                <Grid container justifyContent="flex-end" marginBottom={2}>
                  <TextField
                    label="Search"
                    variant="outlined"
                    sx={{ width: 300, mr: 0 }}
                    value={search}
                    onChange={(e) => setSearch(e.target.value.trim())}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Box>

              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 700 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <StyledTableCell align="center">Subject</StyledTableCell>
                      <StyledTableCell align="center">Topic</StyledTableCell>
                      <StyledTableCell align="center">Author</StyledTableCell>
                      <StyledTableCell align="center">Supervisor</StyledTableCell>
                      <StyledTableCell align="center">Year</StyledTableCell>
                      <StyledTableCell align="center">Type</StyledTableCell>
                      <StyledTableCell align="center">File</StyledTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredRows
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((row, index) => (
                        <StyledTableRow key={index}>
                          <StyledTableCell align="center" sx={{ minWidth: 100 }}>{row.subject || "Not Available"}</StyledTableCell>
                          <StyledTableCell align="center" sx={{ minWidth: 100 }}>{row.topic}</StyledTableCell>
                          <StyledTableCell align="center" sx={{ minWidth: 100 }}>{row.author}</StyledTableCell>
                          <StyledTableCell align="center" sx={{ minWidth: 100 }}>{row.supervisor}</StyledTableCell>
                          <StyledTableCell align="center" sx={{ minWidth: 100 }}>{row.year}</StyledTableCell>
                          <StyledTableCell align="center" sx={{ minWidth: 100 }}>{row.type}</StyledTableCell>
                          <StyledTableCell align="center" sx={{ minWidth: 100 }}>
                            <Button onClick={(e) => openPdfModal(row.fileName, e)}>
                              <RemoveRedEyeIcon sx={{ fontSize: { xs: 16, sm: 20, md: 24 } }} />
                            </Button>
                          </StyledTableCell>
                        </StyledTableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>


              <Grid container justifyContent="flex-start" mx={1} my={2}>
                <Typography>
                  Showing :{" "}
                  {filteredRows.length === 0 ? 0 : page * rowsPerPage + 1} -{" "}
                  {Math.min((page + 1) * rowsPerPage, filteredRows.length)}{" "}
                  Records {filteredRows.length}
                </Typography>
              </Grid>

              <Grid container justifyContent="flex-end" my={-4}>
                <TablePagination
                  rowsPerPageOptions={[10, 15, 20]}
                  component="div"
                  count={filteredRows.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </Grid>

              <Grid container justifyContent="flex-end" alignItems="end" my={4}>
                <Grid>
                  <TextField
                    label="GoPage"
                    placeholder="Go to Page"
                    variant="outlined"
                    size="small"
                    value={gotoPage}
                    onChange={(e) => setGotoPage(e.target.value.trim())}
                    type="number"
                    inputProps={{
                      min: 1,
                      max: Math.ceil(filteredRows.length / rowsPerPage),
                    }}
                    sx={{ width: 100, borderRadius: 4 }}
                  />
                  <Button
                    variant="contained"
                    sx={{ ml: 1 }}
                    onClick={handleGotoPage}
                  >
                    Go
                  </Button>
                </Grid>
              </Grid>

              <Grid container justifyContent="center" my={3}>
                <Pagination
                  count={Math.ceil(filteredRows.length / rowsPerPage)}
                  page={page + 1}
                  onChange={(event, value) => setPage(value - 1)}
                  color="primary"
                  showFirstButton
                  showLastButton
                  renderItem={(item) => <PaginationItem {...item} />}
                />
              </Grid>
            </ChildCard>
          </div>
        </Card>
      )}

      {/* PDF Modal */}
      <Dialog
        open={isOpen}
        onClose={closePdfModal}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            width: "90%",
            height: "90%",
            maxWidth: "1200px",
          }
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
          }}
        >
          {/* <Typography variant="body2">
            {selectedFileName || "PDF Viewer"}
          </Typography> */}
          <Box>
            {/* <IconButton
              onClick={downloadPdf}
              sx={{ color: theme.palette.primary.contrastText, mr: 1 }}
              title="Download PDF"
            >
              <DownloadIcon />
            </IconButton> */}
            <IconButton
              onClick={closePdfModal}
              sx={{ color: theme.palette.primary.contrastText }}
              title="Close"
            >
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers sx={{ padding: 0, height: "100%" }}>
          {selectedFile && (
            <iframe
              src={selectedFile}
              width="100%"
              height="100%"
              style={{ border: "none" }}
              title="PDF Viewer"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}