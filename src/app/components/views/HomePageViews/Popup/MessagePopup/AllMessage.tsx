


// "use client";
// import React, { useState, useEffect, useCallback, useRef } from "react";
// import {
//   Typography,
//   CircularProgress,
//   TableContainer,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   TextField,
//   Box,
//   useMediaQuery,
//   useTheme,
//   Card,
//   Divider,
//   Paper,
// } from "@mui/material";
// import { Icon } from "@iconify/react";
// import { useSession } from "next-auth/react";
// import {
//   encryptData,
//   decryptDataforResponse,
// } from "@/app/api/services/auth/Encrptdecrpt";
// import { getAllMessagesAction } from "@/app/actions/homeAction/AllMessages/getAllMessagesAction";

// type Props = {
//   onData: (value: any) => void;
// };

// const AllMessageClient = ({ onData }: Props) => {
//   const { data: session } = useSession();
//   const [msgdata, setMsgData] = useState<any[]>([]);
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [hasMore, setHasMore] = useState(true);
//   const [subjectSearch, setSubjectSearch] = useState("");
//   const [descSearch, setDescSearch] = useState("");

//   // 🆕 Date filter states
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");

//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const mobileContainerRef = useRef<HTMLDivElement>(null);

//   const theme = useTheme();
//   const isCompact = useMediaQuery(theme.breakpoints.down("lg"));

//   // 🔹 Fetch Messages
//   const fetchData = async (pageIndex: number) => {
//     try {
//       setLoading(true);
//       setError(null);

//       if (!session?.user?.token) throw new Error("Session token is missing");

//       const splitValue = session.user.token.split("NEXT2121ANG");
//       if (!splitValue[1]) throw new Error("Invalid token format");

//       const formfields = {
//         subject: subjectSearch ||null,
//         Description: null,
//         PageIndex: pageIndex,
//         PageCount: null,
//         PageSize: null,
//       };
//       // console.log("Fetching messages for page:", pageIndex);

//       const credentialsJson = JSON.stringify(formfields);
//       const { Data } = encryptData(credentialsJson, splitValue[1]);

//       const response = await getAllMessagesAction(Data);
//       const decryptedData = decryptDataforResponse(
//         response.ApiData,
//         splitValue[1]
//       );
//       const parsedData = JSON.parse(decryptedData);
//       // console.log("Decrypted Messageall Data:", parsedData);

//       if (!Array.isArray(parsedData))
//         throw new Error("Parsed data is not an array");

//       if (pageIndex === 1 && parsedData[0]?.TotalMessages) {
//         onData(parsedData[0].TotalMessages);
//       }

//       if (parsedData.length === 0) {
//         setHasMore(false);
//       } else {
//         setMsgData((prev) => [...prev, ...parsedData]);
//       }
//     } catch (err) {
//       setError("Failed to fetch messages.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData(page);
//   }, [page]);

//   // 🔹 Infinite Scroll
//   const handleScroll = useCallback(() => {
//     if (loading || !hasMore) return;
//     const container = isCompact
//       ? mobileContainerRef.current
//       : tableContainerRef.current;
//     if (container) {
//       const { scrollTop, scrollHeight, clientHeight } = container;
//       if (scrollTop + clientHeight >= scrollHeight * 0.8) {
//         setPage((prev) => prev + 1);
//       }
//     }
//   }, [loading, hasMore, isCompact]);

//   useEffect(() => {
//     const container = isCompact
//       ? mobileContainerRef.current
//       : tableContainerRef.current;
//     if (container) {
//       container.addEventListener("scroll", handleScroll);
//       return () => container.removeEventListener("scroll", handleScroll);
//     }
//   }, [handleScroll, isCompact]);

//   // ✅ Parse dd-mm-yyyy safely
//   const parseDate = (dateStr: string) => {
//     if (!dateStr) return null;
//     const [day, month, year] = dateStr.split("-");
//     if (!day || !month || !year) return null;
//     return new Date(Number(year), Number(month) - 1, Number(day));
//   };

//   // ✅ Always return dd-mm-yyyy
//   const formatDate = (dateStr: string) => {
//     if (!dateStr) return "";
//     const [day, month, year] = dateStr.split("-");
//     if (day && month && year)
//       return `${day.padStart(2, "0")}-${month.padStart(2, "0")}-${year}`;
//     return dateStr;
//   };

//   // 🔹 Apply search + date filters
//     const filteredMessages = msgdata.filter((msg) => {
//         const subjectMatch = msg.SUBJECT?.toLowerCase().includes(
//             subjectSearch.toLowerCase()
//         );
//         const descMatch = msg.Announcement?.toLowerCase().includes(
//             descSearch.toLowerCase()
//         );

//         const msgDate = parseDate(msg.AnnouncementDate);
//         let dateMatch = true;

//         if (fromDate) {
//             const from = new Date(fromDate);
//             from.setHours(0, 0, 0, 0); // start of day
//             if (msgDate && msgDate < from) dateMatch = false;
//         }

//         if (toDate) {
//             const to = new Date(toDate);
//             to.setHours(23, 59, 59, 999); // end of day
//             if (msgDate && msgDate > to) dateMatch = false;
//         }

//         return subjectMatch && descMatch && dateMatch;
//     });
//    const handeeldownload = (FileName: string) => () => {
//   const fileUrl = `https://ums.lpu.in/lpuums/DownloadFtp.aspx?Filename=${encodeURIComponent(
//     FileName
//   )},MyMessages`;


//   window.open(fileUrl, "_blank");
// };

//   return (
//     <Box
//       sx={{
//         width: "100%",
//         padding: 2,
//         height: "100%",
//         display: "flex",
//         flexDirection: "column",
//         overflow: "hidden",
//       }}
//     >
//       {/* 🔹 Filters */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: { lg: "space-between", xs: "center", md: "space-between" },
//           alignItems: "center",
//           flexWrap: "wrap",
//           gap: 2,
//           flexShrink: 0,
//           marginBottom: "5px",
//         }}
//       >
//         {/* <Typography
//           variant="h6"
//           sx={{
//             fontSize: { xs: 13 },
//             whiteSpace: "nowrap",
//             color: "secondary.main",
//           }}
//         >
//           Kindly Scroll down to view more detail
//         </Typography> */}

//          {isCompact ? (
//             <Box
//           sx={{
//             width: { xs: "90%", lg: "auto" },
//             display: "flex",
//             flexDirection: { xs: "column", lg: "row", md: "row", sm: "row" },
//             alignItems: { lg: "center", xs: "stretch", sm: "center" },
//             gap: 1,
//             fontSize: 1,
//           }}
//         >
//           <Box display="flex" gap={1}>
//           <TextField
//             fullWidth
            
//             variant="outlined"
//             label="Search by Subject"
//             value={subjectSearch}
//             onChange={(e) => setSubjectSearch(e.target.value)}
//             sx={{ width: { xs: "100%", sm: 200 },fontSize: 1, }}
//           />
//           <TextField
//             fullWidth
//             variant="outlined"
//             label="Search by Description"
//             value={descSearch}
//             onChange={(e) => setDescSearch(e.target.value)}
//             sx={{ width: { xs: "100%", sm: 200 } }}
//           />
//           </Box>
//           <Box display="flex" gap={1}>
//           <TextField
//             type="date"
//             label="From Date"
//             InputLabelProps={{ shrink: true }}
//             value={fromDate}
//             onChange={(e) => setFromDate(e.target.value)}
//             sx={{ width: { xs: "50%", sm: 160 } }}
//           />
//           <TextField
//             type="date"
//             label="To Date"
//             InputLabelProps={{ shrink: true }}
//             value={toDate}
//             onChange={(e) => setToDate(e.target.value)}
//             sx={{ width: { xs: "50%", sm: 160 } }}
//           />
//           </Box>
//         </Box>
//          ):( <Box
//           sx={{
//             width: { xs: "100%", lg: "auto" },
//             display: "flex",
//             flexDirection: { xs: "column", lg: "row", md: "row", sm: "row" },
//             alignItems: { lg: "center", xs: "stretch", sm: "center" },
//             gap: 1,
//           }}
//         >
//           <TextField
//             fullWidth
//             variant="outlined"
//             label="Search by Subject"
//             value={subjectSearch}
//             onChange={(e) => setSubjectSearch(e.target.value)}
//             sx={{ width: { xs: "100%", sm: 200 } }}
//           />
//           <TextField
//             fullWidth
//             variant="outlined"
//             label="Search by Description"
//             value={descSearch}
//             onChange={(e) => setDescSearch(e.target.value)}
//             sx={{ width: { xs: "100%", sm: 200 } }}
//           />
//           <TextField
//             type="date"
//             label="From Date"
//             InputLabelProps={{ shrink: true }}
//             value={fromDate}
//             onChange={(e) => setFromDate(e.target.value)}
//             sx={{ width: { xs: "50%", sm: 160 } }}
//           />
//           <TextField
//             type="date"
//             label="To Date"
//             InputLabelProps={{ shrink: true }}
//             value={toDate}
//             onChange={(e) => setToDate(e.target.value)}
//             sx={{ width: { xs: "50%", sm: 160 } }}
//           />
//         </Box>)}

       
//       </Box>

//       {/* 🔹 Main Content */}
//       {error && (
//         <Typography color="error" textAlign="center" mt={2}>
//           {error}
//         </Typography>
//       )}

//       <Box
//         sx={{
//           flex: 1,
//           overflow: "hidden",
//           display: "flex",
//           flexDirection: "column",
//         }}
//       >
//         {isCompact ? (
//           // 🟢 Mobile Card Layout
//           <Box ref={mobileContainerRef} sx={{ overflowY: "auto", flex: 1 }}>
//             {filteredMessages.map((item, index) => (
//               <React.Fragment key={index}>
//                 <Box
//                   sx={{
//                     display: "flex",
//                     alignItems: "center",
//                     margin: "10px 0",
//                     width: "98%",
//                     padding: "7px",
//                   }}
//                 >
//                   <Card
//                     sx={{
//                       cursor: "default",
//                       borderLeft: `2px solid ${theme.palette.primary.main}`,
//                       display: "flex",
//                       flexDirection: "column",
//                       boxShadow: "none",
//                       borderRadius: 0,
//                       padding: 1,
//                       wordBreak: "break-word",
//                     }}
//                   >
//                     <Typography fontWeight="bold" sx={{ wordBreak: "break-word" }}>
//                       <Typography component="span" sx={{ marginRight: 1 }}>
//                         {item.SrNo}.)
//                       </Typography>
//                       <Typography component="span" color="primary.main">
//                         {item.SUBJECT}
//                       </Typography>
//                       <Typography
//                         component="span"
//                         sx={{
//                           fontSize: "0.8em",
//                           fontWeight: "bold",
//                           color: "secondary.main",
//                           padding: "3px",
//                           whiteSpace: "nowrap",
//                           display: "inline-block",
//                           float: "right",
//                         }}
//                       >
//                         {formatDate(item.AnnouncementDate)}
//                       </Typography>
//                     </Typography>
//                     <Typography
//                       variant="body2"
//                       sx={{
//                         wordBreak: "break-word",
//                         mt: 1,
//                         "& a": {
//                           color: "inherit",
//                           textDecoration: "none",
//                           transition: "none",
//                         },
//                       }}
//                       dangerouslySetInnerHTML={{ __html: item.Announcement }}
//                     />
//                     {item.FileName && (
//                       <Box mt={1}>
//                         <Icon
//                           icon="entypo:attachment"
//                           style={{ fontSize: "20px", cursor: "pointer" }}
//                           onClick={handeeldownload(item.FileName)}
//                         />
//                       </Box>
//                     )}
//                   </Card>
//                 </Box>
//                 {index !== filteredMessages.length - 1 && <Divider />}
//               </React.Fragment>
//             ))}
//           </Box>
//         ) : (
//           // 🟢 Desktop Table Layout
//           <Paper
//             elevation={0}
//             sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}
//           >
//             <TableContainer
//               ref={tableContainerRef}
//               sx={{
//                 flex: 1,
//                 overflow: "auto",
//                 "&::-webkit-scrollbar": { width: "8px", height: "8px" },
//                 "&::-webkit-scrollbar-thumb": { borderRadius: "2px" },
//               }}
//             >
//               <Table>
//                 <TableHead
//                   sx={{
//                     position: "sticky",
//                     top: 0,
//                     zIndex: 1,
//                     backgroundColor: "background.paper",
//                   }}
//                 >
//                   <TableRow>
//                     <TableCell align="center"><b>SrNo</b></TableCell>
//                     <TableCell align="center"><b>Subject</b></TableCell>
//                     <TableCell align="center"><b>Description</b></TableCell>
//                     <TableCell align="center"><b>Entry Date</b></TableCell>
//                     <TableCell align="center"><b>Attachment</b></TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredMessages.map((row, index) => (
//                     <TableRow key={index}>
//                       <TableCell align="center">{row.SrNo}</TableCell>
//                       <TableCell
//                         align="center"
//                         sx={{ whiteSpace: "normal", wordBreak: "break-word", maxWidth: 200 }}
//                       >
//                         {row.SUBJECT}
//                       </TableCell>
//                       <TableCell
//                         align="left"
//                         sx={{
//                           verticalAlign: "top",
//                           whiteSpace: "normal",
//                           wordBreak: "break-word",
//                           maxWidth: 600,
//                           overflowWrap: "break-word",
//                           "& a": {
//                             color: "inherit",
//                             textDecoration: "none",
//                           },
//                         }}
//                         dangerouslySetInnerHTML={{ __html: row.Announcement }}
//                       />
                 
//                       <TableCell align="center">
//                         {formatDate(row.AnnouncementDate)}
//                       </TableCell>
//                            <TableCell align="center">
//                         {row.FileName ? (
//                           <Icon
//                             icon="entypo:attachment"
//                             style={{ fontSize: "22px", cursor: "pointer" }}
//                           onClick={handeeldownload(row.FileName)}
//                           />
//                         ) : (
//                           <Box sx={{ visibility: "hidden" }}>
//                             <Icon
//                               icon="entypo:attachment"
//                               style={{ fontSize: "22px" }}
//                             />
//                           </Box>
//                         )}
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </Paper>
//         )}

//         {loading && (
//           <Box display="flex" justifyContent="center" mt={2}>
//             <CircularProgress />
//           </Box>
//         )}

//         {!loading && filteredMessages.length === 0 && (
//           <Typography textAlign="center" mt={2}>
//             No messages found.
//           </Typography>
//         )}
//       </Box>
//     </Box>
//   );
// };

// export default AllMessageClient;



"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Typography,
  CircularProgress,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  Box,
  useMediaQuery,
  useTheme,
  Card,
  Divider,
  Paper,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { useSession } from "next-auth/react";
import {
  encryptData,
  decryptDataforResponse,
} from "@/app/api/services/auth/Encrptdecrpt";
import { getAllMessagesAction } from "@/app/actions/homeAction/AllMessages/getAllMessagesAction";

type Props = {
  onData: (value: any) => void;
};

const PAGE_SIZE = 20; // change if you want more/less items per page

const AllMessageClient = ({ onData }: Props) => {
  const { data: session } = useSession();
  const [msgdata, setMsgData] = useState<any[]>([]);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  // Filters (UI date inputs give yyyy-mm-dd)
  const [subjectSearch, setSubjectSearch] = useState("");
  const [descSearch, setDescSearch] = useState("");
  const [fromDate, setFromDate] = useState(""); // yyyy-mm-dd
  const [toDate, setToDate] = useState(""); // yyyy-mm-dd

  const tableContainerRef = useRef<HTMLDivElement | null>(null);
  const mobileContainerRef = useRef<HTMLDivElement | null>(null);

  const skipNextPageEffectRef = useRef(false); // avoid double fetch on reset
  const theme = useTheme();
  const isCompact = useMediaQuery(theme.breakpoints.down("lg"));

  // Helper: Build API payload using exact keys your backend expects
  const buildPayload = (pageIndex: number) => {
    return {
      Subject: subjectSearch ? subjectSearch : null,
      Description: descSearch ? descSearch : null,
      PageIndex: pageIndex,
      PageCount: null,
      PageSize: PAGE_SIZE,
      DateFrom: fromDate ? fromDate : null, // keep yyyy-mm-dd as you showed
      DateTo: toDate ? toDate : null,
    };
  };

  // Fetch from API with current filters and pageIndex
  const fetchData = async (pageIndex: number) => {
    try {
      setLoading(true);
      setError(null);

      if (!session?.user?.token) throw new Error("Session token missing");
      const splitValue = session.user.token.split("NEXT2121ANG");
      if (!splitValue[1]) throw new Error("Invalid token format");

      const formfields = buildPayload(pageIndex);
      const credentialsJson = JSON.stringify(formfields);
      // console.log("Fetching messages for page:", pageIndex);
      // console.log("Payload:", formfields);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      const response = await getAllMessagesAction(Data);
      const decrypted = decryptDataforResponse(response.ApiData, splitValue[1]);
      const parsed = JSON.parse(decrypted);
  // console.log("Decrypted Messageall Data:", parsed);
      if (!Array.isArray(parsed)) throw new Error("Parsed data is not an array");

      // If API returns total in first item (as you used earlier), forward it
      if (pageIndex === 1 && parsed[0]?.TotalMessages !== undefined) {
        onData(parsed[0].TotalMessages);
      }

      if (parsed.length === 0) {
        if (pageIndex === 1) {
          setMsgData([]);
        }
        setHasMore(false);
      } else {
        setHasMore(parsed.length >= PAGE_SIZE); // if less than page size, no more
        setMsgData((prev) => (pageIndex === 1 ? parsed : [...prev, ...parsed]));
      }
    } catch (err) {
      console.error("fetchData error:", err);
      setError("Failed to fetch messages.");
    } finally {
      setLoading(false);
    }
  };

  // PAGE change effect (infinite scroll). Skipped when skipNextPageEffectRef is true.
  useEffect(() => {
    if (skipNextPageEffectRef.current) {
      // we've already triggered fetch manually (e.g. after filter), skip this automatic run
      skipNextPageEffectRef.current = false;
      return;
    }
    fetchData(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  // When filters change -> clear list and fetch page 1 from server
  useEffect(() => {
    const applyFilters = async () => {
      setMsgData([]);
      setHasMore(true);
      // avoid the page-effect re-fetch: we'll call fetchData(1) directly
      skipNextPageEffectRef.current = true;
      setPage(1); // keep state consistent
      await fetchData(1);
    };

    // call immediately on filter change
    applyFilters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectSearch, descSearch, fromDate, toDate]);

  // Infinite scroll handler
  const handleScroll = useCallback(() => {
    if (loading || !hasMore) return;
    const container = isCompact ? mobileContainerRef.current : tableContainerRef.current;
    if (!container) return;

    const { scrollTop, clientHeight, scrollHeight } = container;
    // trigger when near bottom (20% from bottom)
    if (scrollTop + clientHeight >= scrollHeight - 100) {
      setPage((p) => p + 1);
    }
  }, [loading, hasMore, isCompact]);

  useEffect(() => {
    const container = isCompact ? mobileContainerRef.current : tableContainerRef.current;
    if (!container) return;
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [handleScroll, isCompact]);

  const handleDownload = (FileName: string) => () => {
    const fileUrl = `https://ums.lpu.in/lpuums/DownloadFtp.aspx?Filename=${encodeURIComponent(
      FileName
    )},MyMessages`;
    window.open(fileUrl, "_blank");
  };

  // Display date as received (your API returns "2025-11-24" style)
  const formatDisplayDate = (d?: string) => (d ? d : "");

  return (
    <Box sx={{ width: "100%", padding: 2, height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Filters */}
      <Box sx={{ display: "flex", justifyContent: { lg: "space-between", xs: "center", md: "space-between" }, alignItems: "center", flexWrap: "wrap", gap: 2, flexShrink: 0, marginBottom: "5px" }}>
        {isCompact ? (
          <Box sx={{ width: { xs: "90%", lg: "auto" }, display: "flex", flexDirection: { xs: "column", lg: "row" }, gap: 1 }}>
            <Box display="flex" gap={1}>
              <TextField fullWidth variant="outlined" label="Search by Subject" value={subjectSearch} onChange={(e) => setSubjectSearch(e.target.value)} sx={{ width: { xs: "100%", sm: 200 } }} />
              <TextField fullWidth variant="outlined" label="Search by Description" value={descSearch} onChange={(e) => setDescSearch(e.target.value)} sx={{ width: { xs: "100%", sm: 200 } }} />
            </Box>
            <Box display="flex" gap={1}>
              <TextField type="date" label="From Date" InputLabelProps={{ shrink: true }} value={fromDate} onChange={(e) => setFromDate(e.target.value)} sx={{ width: { xs: "50%", sm: 160 } }} />
              <TextField type="date" label="To Date" InputLabelProps={{ shrink: true }} value={toDate} onChange={(e) => setToDate(e.target.value)} sx={{ width: { xs: "50%", sm: 160 } }} />
            </Box>
          </Box>
        ) : (
          <Box sx={{ width: { xs: "100%", lg: "auto" }, display: "flex", flexDirection: { xs: "column", lg: "row" }, gap: 1 }}>
            <TextField fullWidth variant="outlined" label="Search by Subject" value={subjectSearch} onChange={(e) => setSubjectSearch(e.target.value)} sx={{ width: { xs: "100%", sm: 200 } }} />
            <TextField fullWidth variant="outlined" label="Search by Description" value={descSearch} onChange={(e) => setDescSearch(e.target.value)} sx={{ width: { xs: "100%", sm: 200 } }} />
            <TextField type="date" label="From Date" InputLabelProps={{ shrink: true }} value={fromDate} onChange={(e) => setFromDate(e.target.value)} sx={{ width: { xs: "50%", sm: 160 } }} />
            <TextField type="date" label="To Date" InputLabelProps={{ shrink: true }} value={toDate} onChange={(e) => setToDate(e.target.value)} sx={{ width: { xs: "50%", sm: 160 } }} />
          </Box>
        )}
      </Box>

      {/* Main list */}
      <Box sx={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {isCompact ? (
          <Box ref={mobileContainerRef} sx={{ overflowY: "auto", flex: 1 }}>
            {msgdata.map((item, idx) => (
              <React.Fragment key={idx}>
                <Box sx={{ display: "flex", alignItems: "center", margin: "10px 0", width: "98%", padding: "7px" }}>
                  <Card sx={{ cursor: "default", borderLeft: `2px solid ${theme.palette.primary.main}`, display: "flex", flexDirection: "column", boxShadow: "none", borderRadius: 0, padding: 1, wordBreak: "break-word" }}>
                    <Typography fontWeight="bold" sx={{ wordBreak: "break-word" }}>
                      <Typography component="span" sx={{ marginRight: 1 }}>{item.SrNo}.)</Typography>
                      <Typography component="span" color="primary.main">{item.SUBJECT}</Typography>
                      <Typography component="span" sx={{ fontSize: "0.8em", fontWeight: "bold", color: "secondary.main", padding: "3px", whiteSpace: "nowrap", display: "inline-block", float: "right" }}>
                        {formatDisplayDate(item.AnnouncementDate)}
                      </Typography>
                    </Typography>

                    <Typography variant="body2" sx={{ wordBreak: "break-word", mt: 1, "& a": { color: "inherit", textDecoration: "none" } }} dangerouslySetInnerHTML={{ __html: item.Announcement }} />

                    {item.FileName && (
                      <Box mt={1}>
                        <Icon icon="entypo:attachment" style={{ fontSize: "20px", cursor: "pointer" }} onClick={handleDownload(item.FileName)} />
                      </Box>
                    )}
                  </Card>
                </Box>
                {idx !== msgdata.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </Box>
        ) : (
          <Paper elevation={0} sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <TableContainer ref={tableContainerRef} sx={{ flex: 1, overflow: "auto", "&::-webkit-scrollbar": { width: "8px" } }}>
              <Table>
                <TableHead sx={{ position: "sticky", top: 0, zIndex: 1, backgroundColor: "background.paper", }}>
                  <TableRow>
                    <TableCell align="center" sx={{color:"primary.main"}}><b>SrNo</b></TableCell>
                    <TableCell align="center" sx={{color:"primary.main"}}><b>Subject</b></TableCell>
                    <TableCell align="center" sx={{color:"primary.main"}}><b>Description</b></TableCell>
                    <TableCell align="center" sx={{color:"primary.main"}}><b>Entry Date</b></TableCell>
                    <TableCell align="center" sx={{color:"primary.main"}}><b>Attachment</b></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {msgdata.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell align="center">{row.SrNo}</TableCell>
                      <TableCell align="center" sx={{ whiteSpace: "normal", wordBreak: "break-word", maxWidth: 200 }}>{row.SUBJECT}</TableCell>
                      <TableCell align="left" sx={{ verticalAlign: "top", whiteSpace: "normal", wordBreak: "break-word", maxWidth: 600, overflowWrap: "break-word", "& a": { color: "inherit", textDecoration: "none" } }} dangerouslySetInnerHTML={{ __html: row.Announcement }} />
                      <TableCell align="center">{formatDisplayDate(row.AnnouncementDate)}</TableCell>
                      <TableCell align="center">
                        {row.FileName ? <Icon icon="entypo:attachment" style={{ fontSize: "22px", cursor: "pointer" }} onClick={handleDownload(row.FileName)} /> : <Box sx={{ visibility: "hidden" }}><Icon icon="entypo:attachment" style={{ fontSize: "22px" }} /></Box>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        {loading && (
          <Box display="flex" justifyContent="center" mt={2}>
            <CircularProgress />
          </Box>
        )}

        {!loading && msgdata.length === 0 && (
          <Typography textAlign="center" mt={2}>No messages found.</Typography>
        )}
      </Box>
    </Box>
  );
};

export default AllMessageClient;
