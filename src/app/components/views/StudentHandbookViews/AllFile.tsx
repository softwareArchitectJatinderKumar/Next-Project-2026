// import React from 'react';
// import { useSelector, useDispatch } from '@/store/hooks';
// import Box from '@mui/material/Box';
// import Divider from '@mui/material/Divider';

// import IconButton from '@mui/material/IconButton';

// import { useTheme } from '@mui/material/styles';
// import { IconCheck, IconMenu2 } from '@tabler/icons-react';
// import { Button } from '@mui/material';


// interface ColorsType {
//   lineColor: string;
//   disp: string;
//   id: number;
// }

// interface Props {
//   toggleNoteSidebar: (event: React.MouseEvent<HTMLElement>) => void;
// }

// const AllFile: React.FC<Props> = ({ toggleNoteSidebar }) => {

//   const theme = useTheme();
//   const dispatch = useDispatch();

//   const colorvariation: ColorsType[] = [
//     { id: 1, lineColor: theme.palette.warning.main, disp: 'warning' },
//     { id: 2, lineColor: theme.palette.info.main, disp: 'info' },
//     { id: 3, lineColor: theme.palette.error.main, disp: 'error' },
//     { id: 4, lineColor: theme.palette.success.main, disp: 'success' },
//     { id: 5, lineColor: theme.palette.primary.main, disp: 'primary' },
//   ];

//   return (
//   <Box sx={{ height: { lg: 'calc(100vh - 250px)', sm: '100vh' }, maxHeight: '700px' }}>

//       <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
//         <IconButton onClick={toggleNoteSidebar}>
//           <IconMenu2 stroke={1.5} />
//         </IconButton>
//        <Button>Upload Doc's</Button>
//       </Box>
//       <Divider />
//       <Box>

//       </Box>

//     </Box>
//   );
// };

// export default AllFile;




// import React from "react";
// import { useDispatch } from "@/store/hooks";
// import {
//   Box,
//   Divider,
//   IconButton,
//   Typography,
//   Button,
//   Card,
//   CardContent,
//   CardActions,
//   Grid,
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import { IconMenu2, IconFileText, IconFileWord, IconEye, IconDownload, IconTrash } from "@tabler/icons-react";


// interface Props {
//   toggleNoteSidebar: (event: React.MouseEvent<HTMLElement>) => void;
// }

// const AllFile: React.FC<Props> = ({ toggleNoteSidebar }) => {
//   const theme = useTheme();
//   const dispatch = useDispatch();

//   // Example files
//   const files = [
//     { id: 1, name: " Report", type: "pdf", size: "2.3 MB", date: "2025-09-29" },
//     { id: 2, name: "Offer Letter", type: "word", size: "1.1 MB", date: "2025-09-15" },
//     { id: 3, name: "SRS", type: "pdf", size: "850 KB", date: "2025-08-20" },

//   ];

//   // Pick icon based on file type
//   const getFileIcon = (type: string) => {
//     if (type === "pdf") {
//       return <IconFileText size={40} color={theme.palette.error.main} />;
//     }
//     if (type === "word") {
//       return <IconFileWord size={40} color={theme.palette.info.main} />;
//     }
//     return <IconFileText size={40} />;
//   };

//   return (
//     <Box sx={{ height: { lg: "calc(100vh - 250px)", sm: "100vh" }, maxHeight: "700px" }}>
//       {/* Header */}
//       <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
//         <IconButton onClick={toggleNoteSidebar}>
//           <IconMenu2 stroke={1.5} />
//         </IconButton>
//         {/* <Button variant="contained">Upload Doc's</Button> */}
//       </Box>

//       <Divider />

//       {/* File Cards Section */}
//       <Box p={2}>
//         <Grid container spacing={2}>
//           {files.map((file) => (
//             <Grid size={{xs:12,sm:6,md:2.5}} key={file.id}>
//               <Box
//                 sx={{
//                   boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
//                   transition: "0.3s",
//                   "&:hover": { transform: "translateY(-4px)", boxShadow: "0px 6px 16px rgba(0,0,0,0.12)" },
//                 }}
//               >
//                 <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                   {getFileIcon(file.type)}
//                   <Box>
//                     <Typography variant="subtitle1" fontWeight={600}>
//                       {file.name}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                 {file.date} <br/> {file.size} 
//                     </Typography>
//                   </Box>
//                 </CardContent>
//                 <CardActions sx={{ justifyContent: "flex-end" }}>
//                   <IconButton color="primary">
//                     <IconEye size={20} />
//                   </IconButton>
//                  {/* <Icon icon="weui:eyes-on-filled" width={20} height={20} color="blue" /> */}
//                   <IconButton color="success">
//                     <IconDownload size={20} />
//                   </IconButton>

//                 </CardActions>
//               </Box>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//     </Box>
//   );
// };

// export default AllFile;




// import React, { useEffect, useState } from "react";
// import { useDispatch } from "@/store/hooks";
// import {
//   Box,
//   Divider,
//   IconButton,
//   Typography,
//   CardContent,
//   CardActions,
//   Grid,
//   useMediaQuery,
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import { IconMenu2, IconFileText, IconFileWord, IconEye, IconDownload } from "@tabler/icons-react";
// import DocumentPopup from "./Docpopup";
// import { Icon } from "@iconify/react";


// interface Props {
//   selectedFolder: string | null;
//   toggleNoteSidebar: (event: React.MouseEvent<HTMLElement>) => void;
// }

// const AllFile: React.FC<Props> = ({ toggleNoteSidebar,selectedFolder }) => {
//    const theme = useTheme();
//     const isDarkMode = theme.palette.mode === "dark";
//   const dispatch = useDispatch();

//   const [openPopup, setOpenPopup] = useState(false);

//   const [selectedFile, setSelectedFile] = useState<{ name: string; url: string } | null>(null);






//     const files = [
//     { id: 1, name: "Report", type: "pdf", size: "2.3 MB", date: "2025-09-29", url: "/doc/LPU.pdf" },
//     { id: 2, name: "Offer Letter", type: "word", size: "1.1 MB", date: "2025-09-15", url: "/doc/CA.docx" },
//     { id: 3, name: "SRS", type: "pdf", size: "850 KB", date: "2025-08-20", url: "/doc/LPU.pdf" },
//   ]

//   // Pick icon based on file type
//   const getFileIcon = (type: string) => {
//     if (type === "pdf") {
//       return <IconFileText size={40} color={theme.palette.error.main} />;
//     }
//     if (type === "word") {
//       return <IconFileWord size={40} color={theme.palette.info.main} />;
//     }
//     return <IconFileText size={40} />;
//   };

//   const handleOpenPopup = (file: any) => {
//     setSelectedFile(file);
//     setOpenPopup(true);
//   };

//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   return (
//     <Box sx={{ height: { lg: "calc(100vh - 250px)", sm: "100vh" }, maxHeight: "700px" }}>


//       <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
//         {isMobile ? (

//           <IconButton onClick={toggleNoteSidebar}>
//             <IconMenu2 stroke={1.5} />
//           </IconButton>

//         ) : (
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//             <Icon
//               icon="mdi:files"
//               style={{
//                 fontSize: "24px",
//                 color: "#78909c",
//                 marginRight: "8px",
//               }}
//             />
//             <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
//               All Files
//             </Typography>
//           </Box>

//         )}
//       </Box>


//       <Divider />

//       {/* File Cards Section */}
//       <Box p={2}>
//         <Grid container spacing={2}>
//           {files.map((file) => (
//             <Grid size={{ xs: 12, sm: 6, md: 2.5 }} key={file.id} sx={{}}>
//               <Box
//                 sx={{
//                   boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
//                   transition: "0.3s",
//                   "&:hover": { transform: "translateY(-4px)", boxShadow: "0px 6px 16px rgba(0,0,0,0.12)" },
//                    backgroundColor: isDarkMode ? "#37474f" : "#fff",
//                     //  background: theme.palette.mode === "light" ? "white" : theme.palette.background.paper,
//                 }}

//               >
//                 <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                   {getFileIcon(file.type)}
//                   <Box>
//                     <Typography variant="subtitle1" fontWeight={600}>
//                       {file.name}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {file.date} <br /> {file.size}
//                     </Typography>
//                   </Box>
//                 </CardContent>
//                 <CardActions sx={{ justifyContent: "flex-end" }}>
//                   <IconButton color="primary" onClick={() => handleOpenPopup(file)}>
//                     <IconEye size={25} />
//                   </IconButton>
//                   <IconButton color="success">
//                     <IconDownload size={25} />
//                   </IconButton>
//                 </CardActions>
//               </Box>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       {/* Popup Component */}
//       {selectedFile && (
//         <DocumentPopup
//           isOpen={openPopup}
//           closeModal={() => setOpenPopup(false)} 
//           filepath={selectedFile.url}
//           />
//       )}
//     </Box>
//   );
// };

// export default AllFile;





// import React, { useEffect, useRef, useState } from "react";
// import { useDispatch } from "@/store/hooks";
// import {
//   Box,
//   Divider,
//   IconButton,
//   Typography,
//   CardContent,
//   CardActions,
//   Grid,
//   useMediaQuery,
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import { IconMenu2, IconFileText, IconFileWord, IconEye, IconDownload } from "@tabler/icons-react";
// import DocumentPopup from "./Docpopup";
// import { Icon } from "@iconify/react";
// import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FileData } from "@/app/actions/StudentHandbook/Files";


// interface Props {
//   selectedFolder: string | null;
//   toggleNoteSidebar: (event: React.MouseEvent<HTMLElement>) => void;
// }

// const AllFile: React.FC<Props> = ({ toggleNoteSidebar, selectedFolder, onDataFetched }: any) => {
//   const theme = useTheme();
//   const isDarkMode = theme.palette.mode === "dark";
//   const dispatch = useDispatch();

//   const [openPopup, setOpenPopup] = useState(false);

//   const [selectedFile, setSelectedFile] = useState<{ name: string; url: string } | null>(null);


//   const folderFiles: Record<
//     string,
//     { id: number; name: string; type: string; size: string; date: string; url: string }[]
//   > = {
//     "Folder 1": [
//       {
//         id: 1,
//         name: "Internship Report",
//         type: "pdf",
//         size: "2.3 MB",
//         date: "2025-09-29",
//         url: "/doc/LPU.pdf",
//       },
//       {
//         id: 2,
//         name: "Joining Letter",
//         type: "word",
//         size: "1.1 MB",
//         date: "2025-09-15",
//         url: "/doc/CA.docx",
//       },


//     ],
//     "Folder 2": [
//       {
//         id: 3,
//         name: "SRS Document",
//         type: "pdf",
//         size: "850 KB",
//         date: "2025-08-20",
//         url: "/doc/LPU.pdf",
//       },
//     ],

//   };



//   // const files = selectedFolder ? folderFiles[selectedFolder] || [] : [];




// const [loading, setLoading] = useState<boolean>(true);
// const isDataFetched = useRef(false);
// const [error, setError] = useState<string | null>(null);
// const { data: session } = useSession();
// // const [rows, setRows] = useState<{}>({});
// const [fILES, setfILES] = useState();





// useEffect(() => {
//   const fetchPlacementData = async () => {
//     if (isDataFetched.current) return;
//     if (!session || !session.user || !session.user.token) {
//       throw new Error("Session or token is missing")
//     }

//     try {
//       var obj =
//       {
//         "routeKey": "profile.GetStudentHandbook",
//         "method": "POST",
//         "body": {

//         },
//         "IsFormData": false,
//         "IsQueryString": false
//       }


//       let splitValue = session?.user?.token?.split("NEXT2121ANG")
//       const credentialsJson = JSON.stringify(obj);
//       const { Data } = encryptData(credentialsJson, splitValue[1]);
//       setLoading(true);

//       const response = await FileData(Data);

//       if (response.status === "success") {
//         let apiData = response.ApiData;
//         let splitValue = String(session?.user?.token).split("NEXT2121ANG");
//         const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//         const parsedData = JSON.parse(decryptedData);



//         setfILES(parsedData);
//         console.log("saloni", parsedData)

//         onDataFetched(parsedData);
//       } else {
//         setError(response.message);
//       }
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Unknown error occurred");
//       console.log(err)
//     } finally {
//       setLoading(false);
//       isDataFetched.current = true;
//     }
//   };

//   fetchPlacementData();
// }, [onDataFetched, session]);


//   // const files = selectedFolder ? fILES[selectedFolder] || [] : [];

//   // Pick icon based on file type
//   const getFileIcon = (type: string) => {
//     if (type === "pdf") {
//       return <IconFileText size={40} color={theme.palette.error.main} />;
//     }
//     if (type === "word") {
//       return <IconFileWord size={40} color={theme.palette.info.main} />;
//     }
//     return <IconFileText size={40} />;
//   };

//   const handleOpenPopup = (file: any) => {
//     setSelectedFile(file);
//     setOpenPopup(true);
//   };

//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   return (
//     <Box sx={{ height: { lg: "calc(100vh - 250px)", sm: "100vh" }, maxHeight: "700px" }}>


//       <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
//         {isMobile ? (

//           <IconButton onClick={toggleNoteSidebar}>
//             <IconMenu2 stroke={1.5} />
//           </IconButton>

//         ) : (
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//             <Icon
//               icon="mdi:files"
//               style={{
//                 fontSize: "24px",
//                 color: "#78909c",
//                 marginRight: "8px",
//               }}
//             />
//             <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
//               {selectedFolder ? `${selectedFolder} ` : "All Files"}
//             </Typography>
//           </Box>

//         )}
//       </Box>


//       <Divider />
//       {/* file section */}


//       <Box p={2}>
//         <Grid container spacing={2}>

//           {files.map((file) => (
//             <Grid size={{ xs: 12, sm: 6, md: 2.5 }} key={file.id}>
//               <Box
//                 sx={{
//                   boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
//                   transition: "0.3s",
//                   "&:hover": {
//                     transform: "translateY(-4px)",
//                     boxShadow: "0px 6px 16px rgba(0,0,0,0.12)",
//                   },
//                   backgroundColor: isDarkMode ? "#37474f" : "#fff",
//                   borderRadius: 2,
//                 }}
//               >
//                 <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                   {getFileIcon(file.type)}
//                   <Box>
//                     <Typography variant="subtitle1" fontWeight={600}>
//                       {file.name}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {file.date} <br /> {file.size}
//                     </Typography>
//                   </Box>
//                 </CardContent>
//                 <CardActions sx={{ justifyContent: "flex-end" }}>
//                   <IconButton color="primary" onClick={() => handleOpenPopup(file)}>
//                     <IconEye size={25} />
//                   </IconButton>
//                   <IconButton color="success">
//                     <IconDownload size={25} />
//                   </IconButton>
//                 </CardActions>
//               </Box>
//             </Grid>
//           ))}

//         </Grid>

//       </Box>



//       {/* Popup Component */}
//       {selectedFile && (
//         <DocumentPopup
//           isOpen={openPopup}
//           closeModal={() => setOpenPopup(false)}
//           filepath={selectedFile.url}
//         />
//       )}
//     </Box>
//   );
// };

// export default AllFile;




// import React, { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Divider,
//   IconButton,
//   Typography,
//   CardContent,
//   CardActions,
//   Grid,
//   useMediaQuery,
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import { IconMenu2, IconFileText, IconFileWord, IconEye, IconDownload } from "@tabler/icons-react";
// import DocumentPopup from "./Docpopup";
// import { Icon } from "@iconify/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FileData } from "@/app/actions/StudentHandbook/Files";
// import { useSession } from "next-auth/react";


// interface FileItem {
//   uguid: string;
//   fileName: string;
//   docType: string;
//   date: string;
//   size: string;
//   url: string;
// }

// interface Folder {
//   folderName: string;
//   documents: FileItem[];
// }


// interface Props {
//   selectedFolder: string | null;
//   toggleNoteSidebar: (event: React.MouseEvent<HTMLElement>) => void;
// }

// const AllFile: React.FC<Props> = ({ toggleNoteSidebar, selectedFolder, onDataFetched }: any) => {
//   const theme = useTheme();
//   const isDarkMode = theme.palette.mode === "dark";
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   const [openPopup, setOpenPopup] = useState(false);
//   const [selectedFile, setSelectedFile] = useState<{ name: string; url: string } | null>(null);




//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();
//    const [currentFolder, setCurrentFolder] = useState<string | null>(null);


//   const [fILES, setfILES] = useState<Folder[]>([]);






//   useEffect(() => {
//     const fetchPlacementData = async () => {
//       if (isDataFetched.current) return;
//       if (!session || !session.user || !session.user.token) {
//         throw new Error("Session or token is missing")
//       }

//       try {
//         var obj =
//         {
//           "routeKey": "profile.GetStudentHandbook",
//           "method": "POST",
//           "body": {

//           },
//           "IsFormData": false,
//           "IsQueryString": false
//         }


//         let splitValue = session?.user?.token?.split("NEXT2121ANG")
//         const credentialsJson = JSON.stringify(obj);
//         const { Data } = encryptData(credentialsJson, splitValue[1]);
//         setLoading(true);

//         const response = await FileData(Data);

//         if (response.status === "success") {
//           let apiData = response.ApiData;
//           let splitValue = String(session?.user?.token).split("NEXT2121ANG");
//           const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);



//           setfILES(parsedData);
//           console.log("saloni", parsedData)

//           if (parsedData.length > 0) {
//             setCurrentFolder(parsedData[0].fileName);
//           }

//           onDataFetched(parsedData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error occurred");
//         console.log(err)
//       } finally {
//         setLoading(false);
//         isDataFetched.current = true;
//       }
//     };

//     fetchPlacementData();
//   }, [onDataFetched, session]);


//   // Get files based on selected folder
//   const files = selectedFolder
//     ? fILES?.find((f) => f.folderName === selectedFolder)?.documents || []
//     : fILES?.flatMap((f) => f.documents);


//   const getFileIcon = (docType: string) => {
//     if (docType === "pdf")
//       return <Box color={theme.palette.error.main}><IconFileText size={40} /></Box>;
//     if (docType === "docx")
//       return <Box color={theme.palette.info.main}><IconFileWord size={40} /></Box>;
//     return <IconFileText size={40} />;
//   };


//   const handleOpenPopup = (file: any) => {
//     setSelectedFile(file);
//     setOpenPopup(true);
//   };

//   return (
//     <Box sx={{ height: { lg: "calc(100vh - 250px)", sm: "100vh" }, maxHeight: "700px" }}>
//       <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
//         {isMobile ? (
//           <IconButton onClick={toggleNoteSidebar}>
//             <IconMenu2 stroke={1.5} />
//           </IconButton>
//         ) : (
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//             <Icon
//               icon="mdi:files"
//               style={{ fontSize: "24px", color: "#78909c", marginRight: "8px" }}
//             />
//             <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
//               {selectedFolder}
//             </Typography>
//           </Box>
//         )}
//       </Box>

//       <Divider />

//       <Box p={2}>
//         <Grid container spacing={2}>
//           {files.map((file) => (
//             <Grid size={{ xs: 12, sm: 6, md: 2.5 }} key={file.uguid}>
//               <Box
//                 sx={{
//                   boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
//                   transition: "0.3s",
//                   "&:hover": {
//                     transform: "translateY(-4px)",
//                     boxShadow: "0px 6px 16px rgba(0,0,0,0.12)",
//                   },
//                   backgroundColor: isDarkMode ? "#37474f" : "#fff",
//                   borderRadius: 1,

//                 }}
//               >
//                 <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                   {getFileIcon(file.docType)}
//                   {/* <Box>
//                     <Typography variant="subtitle1" fontWeight={600} >
//                       {file.fileName}
//                     </Typography>

//                   </Box> */}
//                   <Box>
//   <Typography variant="body2" fontWeight={600}>
//     {file.fileName}
//   </Typography>
// </Box>


//                 </CardContent>
//                 <Divider />
//                 <CardActions sx={{ justifyContent: "flex-end" }}>
//                   <IconButton color="primary" onClick={() => handleOpenPopup(file)}>
//                     <IconEye size={25} />
//                   </IconButton>
//                   <IconButton color="success">
//                     <IconDownload size={25} />
//                   </IconButton>
//                 </CardActions>
//               </Box>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       {selectedFile && (
//         <DocumentPopup
//           isOpen={openPopup}
//           closeModal={() => setOpenPopup(false)}
//           // fileType={file.docType}
//           //  fileType={selectedFile.docType} 
//         // filepath={selectedFile.url}
//         />
//       )}
//     </Box>
//   );
// };

// export default AllFile;








// import React, { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Divider,
//   IconButton,
//   Typography,
//   CardContent,
//   CardActions,
//   Grid,
//   useMediaQuery,
//   Card,
//   CardHeader,
//   Skeleton,
//   Stack,
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import { IconMenu2, IconFileText, IconFileWord, IconEye, IconDownload } from "@tabler/icons-react";
// import DocumentPopup from "./Docpopup";
// import { Icon } from "@iconify/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FileData } from "@/app/actions/StudentHandbook/Files";
// import { useSession } from "next-auth/react";
// import Scrollbar from "@/app/components/custom-scroll/Scrollbar";

// interface FileItem {
//   uguid: string;
//   fileName: string;
//   docType: string;
//   date: string;
//   size: string;
//   url: string;
// }

// interface Folder {
//   folderName: string;
//   documents: FileItem[];
// }


// interface Props {
//   selectedFolder: string | null;
//   toggleNoteSidebar: (event: React.MouseEvent<HTMLElement>) => void;
//   onFirstFolderSelect?: (folderName: string) => void;
// }

// const AllFile: React.FC<Props> = ({ isLoading, toggleNoteSidebar, selectedFolder, onDataFetched, onFirstFolderSelect }: any) => {
//   const theme = useTheme();
//   const isDarkMode = theme.palette.mode === "dark";
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   const [openPopup, setOpenPopup] = useState(false);
//   const [selectedFile, setSelectedFile] = useState<{
//     docType: unknown; fileName: string; uguid: string
//   } | null>(null);
//   const [childFileData, setChildFileData] = useState<any>(null);




//   const [selectedFolderName, setSelectedFolderName] = useState<string | null>(null);

//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();



//   const [fILES, setfILES] = useState<Folder[]>([]);




//   useEffect(() => {
//     const fetchPlacementData = async () => {
//       if (isDataFetched.current) return;
//       if (!session || !session.user || !session.user.token) {
//         throw new Error("Session or token is missing")
//       }

//       try {
//         var obj =

//         {
//           "routeKey": "profile.GetStudentHandbook",
//           "method": "POST",
//           "body": {

//           },
//           "IsFormData": false,
//           "IsQueryString": false
//         }


//         let splitValue = session?.user?.token?.split("NEXT2121ANG")
//         const credentialsJson = JSON.stringify(obj);
//         const { Data } = encryptData(credentialsJson, splitValue[1]);
//         setLoading(true);

//         const response = await FileData(Data);

//         if (response.status === "success") {
//           let apiData = response.ApiData;
//           let splitValue = String(session?.user?.token).split("NEXT2121ANG");
//           const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);



//           setfILES(parsedData);
//           console.log("saloni", parsedData)

//           if (parsedData.length > 0 && !selectedFolder) {
//             const firstFolder = parsedData[0].folderName;
//             onFirstFolderSelect?.(firstFolder);
//           }


//           onDataFetched(parsedData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error occurred");
//         console.log(err)
//       } finally {
//         setLoading(false);
//         isDataFetched.current = true;
//       }
//     };

//     fetchPlacementData();
//   }, [onDataFetched, session]);





//   // Get files based on selected folder
//   const files = selectedFolder
//     ? fILES?.find((f) => f.folderName === selectedFolder)?.documents || []
//     : fILES?.flatMap((f) => f.documents);


//   const getFileIcon = (docType: string) => {
//     if (docType === "pdf")
//       return <Box color={theme.palette.error.main}><IconFileText size={40} /></Box>;
//     if (docType === "docx")
//       return <Box color={theme.palette.info.main}><IconFileWord size={40} /></Box>;
//     return <IconFileText size={40} />;
//   };


//   const handleOpenPopup = (file: any) => {
//     setSelectedFile(file);
//     setOpenPopup(true);
//   };
// const handleFileDataFromChild = (data: any) => {
//   console.log("📂 File data received from DocumentPopup:", data);
//   setChildFileData(data);
// };




//   return (
//     <Box sx={{ height: { lg: "calc(100vh - 250px)", sm: "100vh" }, maxHeight: "700px", overflowY: "auto", }}>
//       <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
//         {isMobile ? (
//           <IconButton onClick={toggleNoteSidebar}>
//             <IconMenu2 stroke={1.5} />
//           </IconButton>
//         ) : (
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//             <Icon
//               icon="mdi:files"
//               style={{ fontSize: "24px", color: "#78909c", marginRight: "8px" }}
//             />
//             <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
//               {selectedFolder}
//             </Typography>
//           </Box>
//         )}
//       </Box>

//       <Divider />



//       {/* <Scrollbar sx={{ height: { xs: "800px" } }}> */}
//       <Box p={2}>
//         <Grid container spacing={2}>
//           {files.map((file) => (
//             <Grid size={{ xs: 12, sm: 6, md: 2.5 }} key={file.uguid}>
//               <Box
//                 sx={{
//                   boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
//                   transition: "0.3s",
//                   "&:hover": {
//                     transform: "translateY(-4px)",
//                     boxShadow: "0px 6px 16px rgba(0,0,0,0.12)",
//                   },
//                   backgroundColor: isDarkMode ? "#37474f" : "#fff",
//                   borderRadius: 1,

//                 }}
//               >
//                 <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                   {getFileIcon(file.docType)}
//                   {/* <Box>
//                     <Typography variant="subtitle1" fontWeight={600} >
//                       {file.fileName}
//                     </Typography>

//                   </Box> */}
//                   <Box>
//                     <Typography variant="body2" fontWeight={600}>
//                       {file.fileName}
//                     </Typography>
//                   </Box>


//                 </CardContent>
//                 <Divider />
//                 <CardActions sx={{ justifyContent: "flex-end" }}>
//                   <IconButton color="primary" onClick={() => handleOpenPopup(file)}>
//                     <IconEye size={25} />
//                   </IconButton>
//                   <IconButton color="success"
//               //  onClick={() => downloadFile(file)}


//    >
//                     <IconDownload size={25} />
//                   </IconButton>
//                 </CardActions>
//               </Box>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//       {/* </Scrollbar> */}

//       {selectedFile && (
//         <DocumentPopup
//           isOpen={openPopup}
//           closeModal={() => setOpenPopup(false)}

//           // filePath={selectedFile.url}
//           // File={selectedFile.docType}
//           fileTypes={selectedFile.docType}
//           filename={selectedFile.fileName}
//           uniqueid={selectedFile.uguid}
//         // filepath={selectedFile.url}
//         onDataFetched={handleFileDataFromChild}
//         />
//       )}
//     </Box>
//   );

// };

// export default AllFile;




















// if (loading || isLoading) {
//    const skeletonCount = fILES?.length || 8;


//   //  console.log(skeletonCount)

//   return <Box sx={{ height: { lg: "calc(100vh - 250px)", sm: "100vh" }, maxHeight: "700px", overflowY: "auto", }}>
//     <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>


//       <Box sx={{ display: "flex", alignItems: "center", gap: 1, m: "10px" }}>
//         <Skeleton variant="circular" width={30} height={30} />
//         <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
//           <Skeleton variant="text" width={80} height={20} />
//         </Typography>
//       </Box>

//     </Box>

//     <Divider />
//     <Box p={2}>
//       <Grid container spacing={2}>
//               {[...Array(skeletonCount)].map((_, index) => (
//         <Grid size={{ xs: 12, sm: 6, md: 2.5 }}    key={index}>
//           <Box
//             sx={{
//               backgroundColor: isDarkMode ? "#37474f" : "#fff",
//               borderRadius: 1,

//             }}
//           ><Card sx={{ boxShadow: 2 }}>
//               <CardContent sx={{ display: "flex", }}>
//                 <Box >
//                   <Box sx={{ display: "flex", gap: 2, mt: "-30px" }}>
//                     <Box>
//                       <Skeleton variant="rectangular" width={30} height={30} />
//                     </Box>
//                     <Box >
//                       <Skeleton variant="text" width={80} height={20} />
//                       <Skeleton variant="text" width={80} height={20} />
//                     </Box>

//                   </Box>

//                 </Box>

//               </CardContent>

//               <Box sx={{ mt: "3", display: "flex", justifyContent: "end", gap: 2 }}>
//                 <Skeleton variant="circular" width={30} height={30} />
//                 <Skeleton variant="circular" width={30} height={30} />
//               </Box>

//             </Card>


//           </Box>

//         </Grid>

//          ))}

//       </Grid>

//     </Box>
//   </Box>

// }















"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Divider,
  IconButton,
  Typography,
  CardContent,
  CardActions,
  Grid,
  useMediaQuery,
  Card,
  Skeleton,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  IconMenu2,
  IconFileText,
  IconFileWord,
  IconEye,
  IconDownload,
} from "@tabler/icons-react";
import { Icon } from "@iconify/react";
import DocumentPopup from "./Docpopup";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { FileData } from "@/app/actions/StudentHandbookActions/Files";
import { useSession } from "next-auth/react";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";

interface FileItem {
  uguid: string;
  fileName: string;
  docType: string;
  date: string;
  size: string;
  url: string;
}

interface Folder {
  folderName: string;
  documents: FileItem[];
}

interface Props {
  selectedFolder: string | null;
  toggleNoteSidebar: (event: React.MouseEvent<HTMLElement>) => void;
  onDataFetched: (data: any) => void;
  onFirstFolderSelect?: (folderName: string) => void;
  isLoading: any
}

const AllFile: React.FC<Props> = ({
  toggleNoteSidebar,
  selectedFolder,
  onDataFetched,
  onFirstFolderSelect,
  isLoading
}) => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { data: session } = useSession();

  const [openPopup, setOpenPopup] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [childFileData, setChildFileData] = useState<string | null>(null);
  const [FILES, setFILES] = useState<Folder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isDataFetched = useRef(false);

  // ✅ Fetch folder + document list
  useEffect(() => {
    const fetchPlacementData = async () => {
      if (isDataFetched.current || !session?.user?.token) return;

      try {
        const obj = {
          routeKey: "profile.GetStudentHandbook",
          method: "POST",
          body: {},
          IsFormData: false,
          IsQueryString: false,
        };

        const splitValue = session.user.token.split("NEXT2121ANG");
        const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

        setLoading(true);
        const response = await FileData(Data);

        if (response.status === "success") {
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);
          setFILES(parsedData);
        

          if (parsedData.length > 0 && !selectedFolder) {
            const firstFolder = parsedData[0].folderName;
            onFirstFolderSelect?.(firstFolder);
          }

          onDataFetched(parsedData);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
        isDataFetched.current = true;
      }
    };

    fetchPlacementData();
  }, [onDataFetched, session]);


  const fetchFileData = async (uguid: string): Promise<string | null> => {
    try {
      if (!session?.user?.token) throw new Error("Missing session token");

      const obj = {
        routeKey: "profile.GetStudentHandbookfile",
        method: "POST",
        body: { file: uguid },
        IsFormData: false,
        IsQueryString: false,
      };

      const splitValue = session.user.token.split("NEXT2121ANG");
      const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);
      const response = await FileData(Data);

      if (response.status === "success") {
        const decrypted = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsed = JSON.parse(decrypted);
       
        return parsed; // Base64 string
      } else {
        return null;
      }
    } catch (err) {
      console.error("Error fetching file data:", err);
      return null;
    }
  };

  //  Download base64 file
  const downloadFile = (fileName: string, base64Data: string, docType: string) => {
    const base64 = base64Data.split(",").pop() ?? base64Data;
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);

    let mimeType = "application/octet-stream";
    if (docType === "pdf") mimeType = "application/pdf";
    if (docType === "docx")
      mimeType =
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

    const blob = new Blob([byteArray], { type: mimeType });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  //  Handle file open popup
  const handleOpenPopup = (file: FileItem) => {
    setSelectedFile(file);
    setOpenPopup(true);
  };



  const files = selectedFolder
    ? FILES?.find((f) => f.folderName === selectedFolder)?.documents || []
    : FILES?.flatMap((f) => f.documents);

  const getFileIcon = (docType: string) => {
    if (docType === "pdf")
      return <Box color={theme.palette.error.main}><IconFileText size={40} /></Box>;
    if (docType === "docx")
      return <Box color={theme.palette.info.main}><IconFileWord size={40} /></Box>;
    return <IconFileText size={40} />;
  };



  
  const folderIndex =
    selectedFolder && FILES.length > 0
      ? FILES.findIndex((f) => f.folderName === selectedFolder)
      : -1;





  if (loading || isLoading) {
    const skeletonCount = FILES?.length || 8;


    //  console.log(skeletonCount)

    return <Box sx={{ height: { lg: "calc(100vh - 250px)", sm: "100vh" }, maxHeight: "700px", overflowY: "auto", }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>


        <Box sx={{ display: "flex", alignItems: "center", gap: 1, m: "10px" }}>
          <Skeleton variant="circular" width={30} height={30} />
          <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
            <Skeleton variant="text" width={80} height={20} />
          </Typography>
        </Box>

      </Box>

      <Divider />
      <Box p={2}>
        <Grid container spacing={2}>
          {[...Array(skeletonCount)].map((_, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 2.5 }} key={index}>
              <Box
                sx={{
                  backgroundColor: isDarkMode ? "#37474f" : "#fff",
                  borderRadius: 1,

                }}
              ><Card sx={{ boxShadow: 2 }}>
                  <CardContent sx={{ display: "flex", }}>
                    <Box >
                      <Box sx={{ display: "flex", gap: 2, mt: "-30px" }}>
                        <Box>
                          <Skeleton variant="rectangular" width={30} height={30} />
                        </Box>
                        <Box >
                          <Skeleton variant="text" width={80} height={20} />
                          <Skeleton variant="text" width={80} height={20} />
                        </Box>

                      </Box>

                    </Box>

                  </CardContent>

                  <Box sx={{ mt: "3", display: "flex", justifyContent: "end", gap: 2 }}>
                    <Skeleton variant="circular" width={30} height={30} />
                    <Skeleton variant="circular" width={30} height={30} />
                  </Box>

                </Card>


              </Box>

            </Grid>

          ))}

        </Grid>

      </Box>
    </Box>

  }



  return (
    <Box sx={{ height: { lg: "calc(100vh - 250px)", sm: "100vh" }, maxHeight: "700px", overflowY: "auto" }}>
      <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
        {isMobile ? (
          <IconButton onClick={toggleNoteSidebar}>
            <IconMenu2 stroke={1.5} />
          </IconButton>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Icon icon="mdi:files" style={{ fontSize: "24px", color: "#78909c", marginRight: "8px" }} />
            <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
              {selectedFolder}
            </Typography>
          </Box>
        )}
      </Box>
      <Divider />

      <Scrollbar sx={{ height: { xs: "300px", md: "500px" } }}>
        <Box p={2}>
          <Grid container spacing={2}>
            {files.map((file, fileIndex) => (
              <Grid size={{ xs: 12, sm: 6, md: 2.5 }} key={file.uguid}>
                <Box
                  sx={{
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
                    transition: "0.3s",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: "0px 6px 16px rgba(0,0,0,0.12)" },
                    backgroundColor: isDarkMode ? "#37474f" : "#fff",
                    borderRadius: 1,
                    height:"162px"
                  }}
                >
                  <CardContent sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    {getFileIcon(file.docType)}
                    <Box>
                      {/* <Typography variant="body2" fontWeight={600}>{file.fileName}</Typography> */}
                      <Typography variant="body2" fontWeight={900}>
                        {folderIndex !== -1 ? `${folderIndex + 1}.${fileIndex + 1} ` : " "}
                        {file.fileName}
                      </Typography>


                    </Box>
                  </CardContent>
                  <Divider />
                  <CardActions sx={{ justifyContent: "flex-end" }}>
                    <IconButton color="primary" onClick={() => handleOpenPopup(file)}>
                      <IconEye size={25} />
                    </IconButton>

                    <IconButton
                      color="success"
                      onClick={async () => {
                        let base64 = childFileData;
                        if (!base64) {
                          base64 = await fetchFileData(file.uguid);
                        }
                        if (base64) {
                          downloadFile(file.fileName, base64, file.docType);
                        } else {
                          alert(" Unable to fetch file data for download.");
                        }
                      }}
                    >
                      <IconDownload size={25} />
                    </IconButton>
                  </CardActions>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Scrollbar>

      {selectedFile && (
        <DocumentPopup
          isOpen={openPopup}
          closeModal={() => setOpenPopup(false)}
          fileTypes={selectedFile.docType}
          filename={selectedFile.fileName}
          uniqueid={selectedFile.uguid}
        // onDataFetched={handleFileDataFromChild}
        />
      )}
    </Box>
  );
};

export default AllFile;








