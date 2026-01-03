
// "use client";
// import React, { useEffect, useMemo, useState } from "react";
// import {
//   Box,
//   Typography,
//   Dialog,
//   Divider,
//   DialogContent,

// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { renderAsync } from "docx-preview";


// interface Documentprops {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
// }




// const DocumentPopup: React.FC<Documentprops> = ({ isOpen, closeModal }) => {

//     useEffect(() => {
//     fetch("/doc/CA.docx")
//       .then(res => res.arrayBuffer())
//       .then(buffer => {
//         renderAsync(buffer, document.getElementById("wordContainer")!);
//       });
//   }, []);

//   const handleClose = () => {
//     closeModal(false);
//   };


//   // const getFileType = (url: string) => {
//   //   if (url.endsWith(".pdf")) return "pdf";
//   //   if (url.endsWith(".doc") || url.endsWith(".docx")) return "word";
//   //   return "unknown";
//   // };

//   //  const fileType = getFileType(fileUrl);

//   return (
//     <Dialog
//       open={isOpen}
//       onClose={handleClose}
//       fullWidth
//       maxWidth="lg"
//       PaperProps={{
//         sx: {
//           width: "100%",
//           // maxHeight: "78vh",   
//           height: "90%",
//           display: "flex",
//           flexDirection: "column",
//         },
//       }}
//     >
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           px: 2,
//           py: 2,
//           flexShrink: 0,
//         }}
//       >
//         <Typography variant="h5" fontWeight={700}>
//           View doc's
//         </Typography>
//         <Box
//           onClick={handleClose}
//           sx={{
//             display: "inline-flex",
//             alignItems: "center",
//             justifyContent: "center",
//             cursor: "pointer",
//             p: 0.8,
//             borderRadius: "50%",
//             transition: "background 0.2s",
//             "&:hover": { backgroundColor: "action.hover" },
//           }}
//         >
//           <CloseIcon sx={{ width: 28, height: 28 }} />
//         </Box>
//       </Box>
//       <Divider />
//       <DialogContent dividers>
//     {/* {fileType === "pdf" && ( */}
//         <iframe
//           src="/doc/LPU.pdf"
//           width="100%"
//           height="710px"
//           style={{ border: "none" }}
//         />
//     {/* )} */}

//     {/* { fileType ===  "word" && ( */}
//         {/* <div id="wordContainer"></div> */}
//         {/* )} */}
//       </DialogContent>




//     </Dialog>

//   );
// };
// export default DocumentPopup;




// "use client";
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   Box,
//   Typography,
//   Dialog,
//   Divider,
//   DialogContent,

// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { renderAsync } from "docx-preview";
// import { Worker, Viewer } from "@react-pdf-viewer/core";
// import "@react-pdf-viewer/core/lib/styles/index.css";
// import "@react-pdf-viewer/default-layout/lib/styles/index.css";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FilePath } from "@/app/actions/StudentHandbook/Docs";

// interface Documentprops {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//     filepath?: string;

//   onDataFetched?: (data: any) => void;
// }



// const DocumentPopup: React.FC<Documentprops> = ({ isOpen, closeModal, fileType,  onDataFetched }: any) => {




//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();

//   // const [fILES, setfILES] = useState();
//   const [fILES, setfILES] = useState<string | null>(null);





//   useEffect(() => {
//     const fetchPlacementData = async () => {
//       if (isDataFetched.current) return;
//       if (!session || !session.user || !session.user.token) {
//         throw new Error("Session or token is missing")
//       }

//       try {
//         var obj =
//         {
//           "routeKey": "profile.GetStudentHandbookfile",
//           "method": "POST",
//           "body": {
//             "file": "F86E0769-33A4-F011-8849-E4115BADC0D0"

//           },
//           "IsFormData": false,
//           "IsQueryString": false
//         }

//         let splitValue = session?.user?.token?.split("NEXT2121ANG")
//         const credentialsJson = JSON.stringify(obj);
//         const { Data } = encryptData(credentialsJson, splitValue[1]);
//         setLoading(true);

//         const response = await FilePath(Data);

//         if (response.status === "success") {
//           let apiData = response.ApiData;
//           let splitValue = String(session?.user?.token).split("NEXT2121ANG");
//           const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//           // decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData)
//           // parsedData = JSON.parse(decryptedData);
//    console.log("documentssss", parsedData)

//             const arrayBuffer = parsedData ;
//             console.log("hghhdys",arrayBuffer)
//             const base64 = arrayBufferToBase64(arrayBuffer);
//             console.log("sss",base64)
//         setfILES(base64);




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




//   useEffect(() => {
//     if (fileType === "word" && fILES) {
//       fetch(fILES)
//         .then(res => res.arrayBuffer())
//         .then(buffer => {
//           const container = document.getElementById("wordContainer");
//           if (container) {
//             container.innerHTML = ""; // clear old content
//             renderAsync(buffer, container);
//           }
//         })
//         .catch(err => console.error("Error rendering Word document:", err));
//     }
//   }, [fileType, fILES]);




//   const handleClose = () => closeModal(false);

//   return (
//     <Dialog
//       open={isOpen}
//       onClose={handleClose}
//       fullWidth
//       maxWidth="lg"
//       PaperProps={{
//         sx: {
//           width: "100%",
//           height: "90%",
//           display: "flex",
//           flexDirection: "column",
//         },
//       }}
//     >
//       <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, py: 2 }}>
//         <Typography variant="h5" fontWeight={700}>
//           View File
//         </Typography>
//         <Box onClick={handleClose} sx={{ cursor: "pointer", p: 0.8, borderRadius: "50%", "&:hover": { backgroundColor: "action.hover" } }}>
//           <CloseIcon sx={{ width: 28, height: 28 }} />
//         </Box>
//       </Box>

//       <Divider />

//       <DialogContent dividers>

//  {fileType === "pdf" && (
//           <iframe
//             src={fILES}
//             width="100%"
//             height="710px"
//             style={{ border: "none" }}
//           />
//         )} 




//         {/* {fileType === "word" && (
//           <div id="wordContainer" style={{ width: "100%", minHeight: "700px" }} />
//         )} */}
//         {fileType === "word" && fILES && (
//           <div
//             id="wordContainer"
//             style={{ width: "100%", minHeight: "700px" }}
//           />
//         )}

//         {!fileType && <Typography>Unsupported file type &  {fileType} </Typography>}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default DocumentPopup;






// // function arrayBufferToBase64(binaryData: ArrayBuffer) {
// //   throw new Error("Function not implemented.");
// // }


// function arrayBufferToBase64(buffer: ArrayBuffer) {
//   let binary = '';
//   const bytes = new Uint8Array(buffer);
//   const len = bytes.byteLength;
//   for (let i = 0; i < len; i++) {
//     binary += String.fromCharCode(bytes[i]);
//   }
//   return btoa(binary);
// }



// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Typography,
//   Dialog,
//   Divider,
//   DialogContent,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { renderAsync } from "docx-preview";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FilePath } from "@/app/actions/StudentHandbook/Docs";

// interface Documentprops {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   filepath?: string;
//   onDataFetched?: (data: any) => void;
//   fileType:any
// }



// const DocumentPopup: React.FC<Documentprops> = ({ isOpen, closeModal, onDataFetched,fileType }) => {

//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [docBuffer, setDocBuffer] = useState<ArrayBuffer | null>(null);
//   const isDataFetched = useRef(false);
//   const { data: session } = useSession();

//   // useEffect(() => {
//   //   const fetchDocument = async () => {
//   //     if (isDataFetched.current) return;
//   //     if (!session?.user?.token) return;

//   //     try {
//   //       const obj = {
//   //         routeKey: "profile.GetStudentHandbookfile",
//   //         method: "POST",
//   //         body: { file: "F86E0769-33A4-F011-8849-E4115BADC0D0" },
//   //         IsFormData: false,
//   //         IsQueryString: false,
//   //       };

//   //       const splitValue = session.user.token.split("NEXT2121ANG");
//   //       const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

//   //       const response = await FilePath(Data);
//   //       if (response.status === "success") {
//   //         const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//   //         const parsedData = JSON.parse(decryptedData);

//   //         // Convert base64 string to ArrayBuffer
//   //         const buffer = base64ToArrayBuffer(parsedData);
//   //         setDocBuffer(buffer);

//   //         onDataFetched?.(parsedData);
//   //       } else {
//   //         setError(response.message);
//   //       }
//   //     } catch (err) {
//   //       setError(err instanceof Error ? err.message : "Unknown error");
//   //     } finally {
//   //       setLoading(false);
//   //       isDataFetched.current = true;
//   //     }
//   //   };

//   //   fetchDocument();
//   // }, [session, onDataFetched]);

//   // useEffect(() => {
//   //   if (docBuffer) {
//   //     const container = document.getElementById("wordContainer");
//   //     if (container) {
//   //       container.innerHTML = "";
//   //       renderAsync(docBuffer, container).catch(err =>
//   //         console.error("Error rendering Word document:", err)
//   //       );
//   //     }
//   //   }
//   // }, [docBuffer]);



// console.log("file",fileType)


//   useEffect(() => {
//     const fetchDocument = async () => {
//       if (!isOpen || !session?.user?.token) return;

//       setLoading(true);
//       setError(null);

//       try {
//         const obj = {
//           routeKey: "profile.GetStudentHandbookfile",
//           method: "POST",
//           body: { file: "F86E0769-33A4-F011-8849-E4115BADC0D0" },
//           IsFormData: false,
//           IsQueryString: false,
//         };

//         const splitValue = session.user.token.split("NEXT2121ANG");
//         const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

//         const response = await FilePath(Data);
//         if (response.status === "success") {
//           const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);

//           const buffer = base64ToArrayBuffer(parsedData);
//           setDocBuffer(buffer);
//           // console.log("saloni", buffer)

//           onDataFetched?.(parsedData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocument();
//   }, [isOpen, session, onDataFetched]);


//   useEffect(() => {
//     if (!isOpen || !docBuffer) return;

//     const container = document.getElementById("wordContainer");
//     if (container) {
//       container.innerHTML = ""; // clear old content
//       renderAsync(docBuffer, container).catch(err =>
//         console.error("Error rendering Word document:", err)
//       );
//     }
//   }, [isOpen, docBuffer]);


//   // const handleClose = () => closeModal(false);

//   const handleClose = () => {
//     setDocBuffer(null);
//     closeModal(false);
//   };


//   return (
//     <Dialog
//       open={isOpen}
//       onClose={handleClose}
//       fullWidth
//       maxWidth="lg"
//       PaperProps={{
//         sx: { width: "100%", height: "90%", display: "flex", flexDirection: "column" },
//       }}
//     >
//       <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, py: 2 }}>
//         <Typography variant="h5" fontWeight={700}>View File</Typography>
//         <Box onClick={handleClose} sx={{ cursor: "pointer", p: 0.8, borderRadius: "50%", "&:hover": { backgroundColor: "action.hover" } }}>
//           <CloseIcon sx={{ width: 28, height: 28 }} />
//         </Box>
//       </Box>

//       <Divider />

//       <DialogContent dividers>
//         {/* {loading && <Typography>Loading document...</Typography>} */}
//         {error && <Typography color="error">{error}</Typography>}

//         {/* /PDF OPEN CODE */}

//         <iframe
//           src={docBuffer}
//           width="100%"
//           height="710px"
//           style={{ border: "none" }}
//         />


//         {!loading && !error && <div id="wordContainer" style={{ width: "100%", minHeight: "700px" }} />}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default DocumentPopup;

// // Helper: convert base64 string to ArrayBuffer
// function base64ToArrayBuffer(base64: string): ArrayBuffer {
//   const binaryString = atob(base64);
//   const len = binaryString.length;
//   const bytes = new Uint8Array(len);
//   for (let i = 0; i < len; i++) {
//     bytes[i] = binaryString.charCodeAt(i);
//   }
//   return bytes.buffer;
// }




// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Typography,
//   Dialog,
//   Divider,
//   DialogContent,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { renderAsync } from "docx-preview";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FilePath } from "@/app/actions/StudentHandbook/Docs";

// interface Documentprops {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   filepath?: string;
//   onDataFetched?: (data: any) => void;

// }



// const DocumentPopup: React.FC<Documentprops> = ({ isOpen, closeModal, onDataFetched }) => {

//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [docBuffer, setDocBuffer] = useState<ArrayBuffer | null>(null);
//   const isDataFetched = useRef(false);
//   const { data: session } = useSession();




//   useEffect(() => {
//     const fetchDocument = async () => {
//       if (!isOpen || !session?.user?.token) return;

//       setLoading(true);
//       setError(null);

//       try {
//         const obj = {
//           routeKey: "profile.GetStudentHandbookfile",
//           method: "POST",
//           body: { file: "F86E0769-33A4-F011-8849-E4115BADC0D0" },
//           IsFormData: false,
//           IsQueryString: false,
//         };

//         const splitValue = session.user.token.split("NEXT2121ANG");
//         const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

//         const response = await FilePath(Data);
//         if (response.status === "success") {
//           const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);
//           console.log("saloniiiiiiiiiiiiiii",parsedData  )

//           const buffer = base64ToArrayBuffer(parsedData);
//           setDocBuffer(buffer);
//           console.log("saloniiiiiiiiiiiiiii", buffer)

//           onDataFetched?.(parsedData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocument();
//   }, [isOpen, session, onDataFetched]);


//   useEffect(() => {
//     if (!isOpen || !docBuffer) return;

//     const container = document.getElementById("wordContainer");
//     if (container) {
//       container.innerHTML = ""; // clear old content
//       renderAsync(docBuffer, container).catch(err =>
//         console.error("Error rendering Word document:", err)
//       );
//     }
//   }, [isOpen, docBuffer]);


//   // const handleClose = () => closeModal(false);

//   const handleClose = () => {
//     setDocBuffer(null);
//     closeModal(false);
//   };


//   return (
//     <Dialog
//       open={isOpen}
//       onClose={handleClose}
//       fullWidth
//       maxWidth="lg"
//       PaperProps={{
//         sx: { width: "100%", height: "90%", display: "flex", flexDirection: "column" },
//       }}
//     >
//       <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, py: 2 }}>
//         <Typography variant="h5" fontWeight={700}>View File</Typography>
//         <Box onClick={handleClose} sx={{ cursor: "pointer", p: 0.8, borderRadius: "50%", "&:hover": { backgroundColor: "action.hover" } }}>
//           <CloseIcon sx={{ width: 28, height: 28 }} />
//         </Box>
//       </Box>

//       <Divider />

//       <DialogContent dividers>
//         {/* {loading && <Typography>Loading document...</Typography>} */}
//         {error && <Typography color="error">{error}</Typography>}

//         {/* /PDF OPEN CODE */}
// {/* 
//         <iframe
//           src={docBuffer}
//           width="100%"
//           height="710px"
//           style={{ border: "none" }}
//         /> */}


//         {!loading && !error && <div id="wordContainer" style={{ width: "100%", minHeight: "700px" }} />}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default DocumentPopup;

// // Helper: convert base64 string to ArrayBuffer
// function base64ToArrayBuffer(base64: string): ArrayBuffer {
//   const binaryString = atob(base64);
//   const len = binaryString.length;
//   const bytes = new Uint8Array(len);
//   for (let i = 0; i < len; i++) {
//     bytes[i] = binaryString.charCodeAt(i);
//   }
//   return bytes.buffer;
// }








// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Typography,
//   Dialog,
//   Divider,
//   DialogContent,
//   TextField,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { renderAsync } from "docx-preview";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FilePath } from "@/app/actions/StudentHandbook/Docs";

// interface Documentprops {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   filepath?: string;
//   onDataFetched?: (data: any) => void;
//   fileTypes:any
//   filename:any
// }

// const DocumentPopup: React.FC<Documentprops> = ({ isOpen, closeModal, onDataFetched,fileTypes }) => {
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [docBuffer, setDocBuffer] = useState<ArrayBuffer | null>(null);
//   const [fileType, setFileType] = useState<string | null>(null); // <-- new
//   const { data: session } = useSession();


//   useEffect(() => {
//     const fetchDocument = async () => {
//       if (!isOpen || !session?.user?.token) return;

//       setLoading(true);
//       setError(null);

//       try {
//         const obj = {
//           routeKey: "profile.GetStudentHandbookfile",
//           method: "POST",
//           body: { file: "F86E0769-33A4-F011-8849-E4115BADC0D0",



//            },
//           IsFormData: false,
//           IsQueryString: false,
//         };

//         const splitValue = session.user.token.split("NEXT2121ANG");
//         const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

//         const response = await FilePath(Data);
//         // console.log("dataaaaa",Data)
//         if (response.status === "success") {
//           const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);

//           console.log("data",parsedData)

//           // If backend provides fileType or file extension, use it
//           // Otherwise, detect from base64 header
//           const fileFormat = detectFileType(parsedData);
//           setFileType(fileFormat);

//           if (fileFormat === "pdf") {
//             // For PDF, create a Blob URL
//             const blob = base64ToBlob(parsedData, "application/pdf");
//             const pdfUrl = URL.createObjectURL(blob);
//             setDocBuffer(pdfUrl as any);
//           } else if (fileFormat === "docx") {
//             const buffer = base64ToArrayBuffer(parsedData);
//             setDocBuffer(buffer);
//           }

//           onDataFetched?.(parsedData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocument();
//   }, [isOpen, session, onDataFetched]);












//   // useEffect(() => {
//   //   const fetchDocument = async () => {
//   //     if (!isOpen || !session?.user?.token) return;

//   //     setLoading(true);
//   //     setError(null);

//   //     try {
//   //       const obj = {
//   //         routeKey: "profile.GetStudentHandbookfile",
//   //         method: "POST",
//   //         body: { file: "F86E0769-33A4-F011-8849-E4115BADC0D0" },
//   //         IsFormData: false,
//   //         IsQueryString: false,
//   //       };

//   //       const splitValue = session.user.token.split("NEXT2121ANG");
//   //       const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

//   //       const response = await FilePath(Data);
//   //       // console.log("dataaaaa",Data)
//   //       if (response.status === "success") {
//   //         const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//   //         const parsedData1 = JSON.parse(decryptedData);

//   //         const parsedData2="UEsDBBQABgAIAAAAIQCj77sdZQEAAFIFAAATAAgCW0NvbnRlbnRfVHlwZXNdLnhtbCCiBAIooAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC0lMtqwzAQRfeF/oPRtthKuiilxMmij2UbaPoBijR2RPVCUl5/31GcmBKSGPLYGKyZe+8Z2dJgtNIqW4AP0pqS9IseycBwK6SpS/Iz+cifSRYiM4Ipa6AkawhkNLy/G0zWDkKGahNKMovRvVAa+Aw0C4V1YLBSWa9ZxFdfU8f4L6uBPvZ6T5RbE8HEPCYPMhy8QcXmKmbvK1xuSJypSfba9KWokkid9GmdHlR4UGFPwpxTkrOIdbowYo8r3zIVqNz0hJl04QEbjiSkyvGAre4LN9NLAdmY+fjJNHbRpfWCCsvnGpXFaZsDnLaqJIdWn9yctxxCwK+kVdFWNJNmx3+UI8S1gnB9isa3Ox5iRMEtALbOnQhLmH7fjOKfeSdIhbkTNlVwfYzWuhMi4pmF5tm/mGNjcyoSO8feuoB3gD9j7N2RTeocB3bgozz917WJaH3xfJBuAwHiQDbd3IjDPwAAAP//AwBQSwMEFAAGAAgAAAAhAB6RGrfvAAAATgIAAAsACAJfcmVscy8ucmVscyCiBAIooAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACsksFqwzAMQO+D/YPRvVHawRijTi9j0NsY2QcIW0lME9vYatf+/TzY2AJd6WFHy9LTk9B6c5xGdeCUXfAallUNir0J1vlew1v7vHgAlYW8pTF41nDiDJvm9mb9yiNJKcqDi1kVis8aBpH4iJjNwBPlKkT25acLaSIpz9RjJLOjnnFV1/eYfjOgmTHV1mpIW3sHqj1FvoYdus4ZfgpmP7GXMy2Qj8Lesl3EVOqTuDKNain1LBpsMC8lnJFirAoa8LzR6nqjv6fFiYUsCaEJiS/7fGZcElr+54rmGT827yFZtF/hbxucXUHzAQAA//8DAFBLAwQUAAYACAAAACEAn4zClvIGAADMFgAAEQAAAHdvcmQvZG9jdW1lbnQueG1svFjtbuO2Ev1foO/A699JZNmWZRvNBo7tLBbYWxi77QPQEm0TlUguSdlJi/vu9wwlf+w6TRynaIBIFMk5M3NmOCT9y91jWbCNsE5qdduKb9otJlSmc6lWt63ff3u4HrSY81zlvNBK3LaehGvdffj5p1+2o1xnVSmUZ4BQbrQ12W1r7b0ZRZHL1qLk7qaUmdVOL/1NpstIL5cyE9FW2zzqtON2aBmrM+Ec9E242nDXauCyx/PQcsu3ECbAXpStufXi8YARvxkkiYbR4BSocwEQPOzEp1DdN0P1I7LqBKh3ERCsOkFKLkN6xrn+ZUidU6T0MqTuKdLgMqSTdCpPE1wboTC41LbkHp92FZXc/lGZawAb7uVCFtI/AbPd38Fwqf64wCJI7RHKbv5mhDQqdS6Kbr5D0betyqpRI3+9lyfTR7V889pLiOI8tVA3jMSjL5zfydpzuKvFp01hCaxFVhTgUSu3lmZfHcpL0TC43oFsXiJgUxa7eVsTn7nU/q60TeswHADPMb+JXVnUlr+MGLfPiCZB7CXOMeF7nTtLSmTwQfFF1ByRG59ZfHYAnROAfibO3Cx2GIMGI8oOq5tw5JnLaodTR4Vw5IHY+Mwa+KMxRwB59SaITndnB71I/AjL5T5fvw1uF6OIZLnna+72i6ZGXJ5ZCHaIvSPEOsEKne3rGWGKt5GW7AGfyqMYmtX7FupHqytzQJPvQ/t0KNlbOjy9AatZ8MdFyL3PmK9rblDJy2z0aaW05YsCFmH5MqxAFiJATyQyvUJTPIZ+yp+msSyokVeMSmLrAw6BC50/0dtgoDcy3PJPWEPdNB72x8lDK/RiC/XUmzZ/6B3hwJl/uW212+mk9zBM9l1TseRV4U9H5kdd0TMaO9P7Xns6/fc09tLBuDtOu99r7PbTcf8+uX9J49y+bEbS6Uy6nefMICtseMzDS+m51XoJ66J9X7NtoGlGUhVSCZZL538DTCu07vetz/sWmdkKUR1xla21JV/iOE16w4dZMyByGVzsD+57k1kvJWvMCH7THYCO60najZMYONkT6EkGSbdbM4dZy6XI/KyeWwRl5GqLgYpO0kNjQfLxbj7uFnPLqBzHyTDtJXE/HbaY4iVydi4zX1nBus3c7NfNR8vNWmYPFhOIBT5aHfV8Rqlxu6PTBTtvvd8pPVlztRJjZ+AKDCP10Sv636v1CGqKQswqe1qSXocyNWNAQ2tk9mah9W40tUE8yGf6ABWvhu1oJDpIEQbxeQK5KKR5kEVBTFCb2ZEoFwIqkKNUgzil4Gfnm1ZN0V+dwbjdHnburydJe3Lda6ez6/Gwl16n7Vnaa/cG8SSe/I+kkdiVoxThxdTIXbzOPdUcna/bTZ5seMhvciYYtHsHE6PaCbLVeSt8tqbmEv59QVLVMvuBQMbBf/pypk6vx6Ut6Q0z2GNYSE+N0pqEl5ZjdBA31vmPQpeMGmAUNgRG+QbW1lN3UxpzagNCE/9hxlF+Hn/Xi6OuQKE+7QsT1arwNKdVtZ/EneF4StXvjXX8tar698U9FNRnYWgk/L4Bv3mGJDZWOGE3SP7P2oqS4UpSlSzXhbaMPKIQNyXaUGWeWQL2Tway4KX86nGjrHeTFzR+cNKfgzZT+atYz1vPsCSRJbhVIeQC65LxXBrpZIYIMYE76w37VDmvGS8kd7WHclE5thFK8pJ9q7iw3KMqLqRjpS6E8zRxo4vKeDSwqYharCqvWMlXSrKCL8Aa04uMiwyXOqDonIHHGzZz/oop8a0Sd2xWyJVQuWS6VAAHGcwB1vMrzDWiwH3wiolHU8gMgKQc9krOsspI7FEcioV2mMFsuDmKK+Q3h+vKS0SLV16EJ9O51Nj+Ms+h1OEAZArwBK/gXQm9Cnrq2CoRTlGebvRVbRIyVnIwd8WwOjUVOeY4zAOr1oIDyYSs3B0bB3VHtimtjiiQCkeuSvk79iX4BsehYMkzWcB32NJwyIyGASXGUH5wk5fQZiRcgnfIwhASOI0znqX4hPiiIIFvB+tdJivy5pgHBetdw8YP/vHFFUO3oWjlEqEj1UCvVC7+w+bCLoWlCDnoVhAuNdPwmMjcT0aIOMJZJ9m3CuqRZeJR2CyoQViQF0025QJ+I4b7+FIEHMgpDZ06GCQIimgnUpkT+Q37tcJMMqAmMLBw892yeb7ExMlk3O/E43+zxDxzfkweHob9fvyPnFgDPC3l+b4S/FAHzOrrnxja0qluSL9FbUe4FMb9QXfQGLf6Lw/VRRv09+hIBiS5WtNRp/lcaO91efguxPJodC14LsBQ2h7Q51Jrf/S5qnz4DJvUdpTpwqG3KUw0J3Tj3PfR0hVkRNvGXGIfpDN1vZ3uXAzN+uJB20rz+86H/wMAAP//AwBQSwMEFAAGAAgAAAAhAAEzi2wIAQAAtQMAABwACAF3b3JkL19yZWxzL2RvY3VtZW50LnhtbC5yZWxzIKIEASigAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArJPLTsMwEEX3SPyDNXvipECFUJ1uUKVuIXyAm0wci/ghewrk7zGtoKmoIhZZzrXm3OPFrNafpmfvGKJ2VkCR5cDQ1q7RVgl4rTY3D8AiSdvI3lkUMGCEdXl9tXrGXlJaip32kSWKjQI6Iv/Ieaw7NDJmzqNNL60LRlIag+Je1m9SIV/k+ZKHMQPKMybbNgLCtrkFVg0e/8N2batrfHL13qClCxX8A3cvSJQ+FxNWBoUkYBRmiQj8sshiTpH4x+InmVIoZlWgocexwGGeql/OWU9pF0/th/EYFlMO93M6tM5SJXf9yOM3mpK4m1NCm3QPJwGDjZbHsMi8Vd8O/OzYyi8AAAD//wMAUEsDBAoAAAAAAAAAIQA/jxAWIY8AACGPAAAVAAAAd29yZC9tZWRpYS9pbWFnZTEucG5niVBORw0KGgoAAAANSUhEUgAAA5gAAALgBAMAAAAD4MWWAAAAJFBMVEXm5ub///+GfG+XjH91a16pnpFiV0lJPjC9s6YmHBHUzMDx8fDdWp5bAAAgAElEQVR42uzbQW8bNxqAYeVQIJAuzW1R30hOYPRIioWQ42iszXkoLggfFUXYe4HttbDC7mB+hbCBgAF7ka/Vn+s3drtdFFtskS5gJX2FwM5rJ06sx+SQojR58Xj7fPJ4Iz/m5J4AkwSTBJMEE0wSTBJMEkwSTDBJMEkwSTDJn1Nuz376EPkRJ5hgkmCSYJJggkmCSYJJgkmCCSYJJgkmCSb5gMlhIIfTJJgkmCSYYJJgkmCSYJJggkmCSYJJgkmCyavASA6nSTBJMMHkjgGTBJMEkwQTTBJMEkwSTBJMMMlLxuQwkMNpEkwSTBJMMEkwSTBJMEkwwSTBJMEkwSTB5FVgJIfTJJgkmGByx4BJgkmCSYIJJgkmCSYJJgkmmOQlY3IYyOE0CSYJJgkmmCSYJJgkmCSYYJJgkmCSYJJg8iowksNpEkwSTDC5Y8AkwSTBJMEEkwSTBJMEkwQTTPKSMTkM5HCaBJMEkwQTTBJMEkwSTBJMMEkwSTBJMEkweRUYyeE0CSYJJpjcMWCSYJJgkmCCSYJJgkmCSYIJJnnJmBwGcjhNgkmCSYIJJgkmCSYJJgkmmCSYJJgkmCSYvAqM5HCaBJMEE0zuGDBJMEkwSTDBJMEkwSTBJMEEk7xkTA4DOZwmwSTBJMEEkwSTBJMEkwQTTBJMEsw/lDMwP5XvZiaWpxmYn8R3c/rTj0wOAzmcvrA8yRR7D+Yn8d2cGJk8bQRMEkwSTBLM384ZmJ9Mzh41wSTBvLxHGMAkwWQBBCYJ5gteBcZzLjicvrCcnU8nMD+R72ZaDrPJGcyP/ru5OpVjjil2h9m/ByqYH1+eXlxNhi4Hl53zR98/+71/dwbmheVsMh360Oo7p3MMi9Lq9Mj58NkTI/Pyxt75fB7n0l/NnLOZaD3P+8pa1XoVg31VWpeiH58P9L++8gzMJ8jTZFqGLvWzcpAFzuR8Ov/y2WlJQ8yus04tYm6v+96p21iF9IwF0AXmeaQ8dl3Mt3k6HKal9GXyQ3neH0opXcnVsM+2Wusq5bi/7jrtOn+7d/33V2BeWp6mJZchd/Irhv6HftrlRe5LPwy3Q+piGjGT1+tN8NHn69Tpedf1dwt5cwbzovJqUnKMvew5DkPJ2XexP8bkkny0S4KZYqiOuXLK1DEK58Lnav6q645d38d+dgLzknLI0aVe5KZpCLdBqW7holr0wSXbhW5xdDZHrYxqnIsxp5S9vu27PAxl3HP+5wNCMzCfNE+jpX2Vq87lfp+rYE2+UcnIb6y3Kdy2ezv33ilVz3XwPiYZn4ucutx1g0zBaVww/fKVT2A+XZ6GGJwxr1tdjv5wTHbpXyZtquaNljFqkvvymK17Hby1ur3xzvkUXUid3MY3KcvFVbY1P83YjMynzC9yjmHZGLMzvvhvjz6ra6OX6gFT63mvl3nv9OujXzu/v3Hay0TrojjKtNyFmIK86w9/todqL/GMbjYVSqt10zQrHftpPyhvl9rOt8vmrZGx+NWXto55qcxz16o6aKd8Gh/T697LMkjLfJtC7nM3PvjO4fQT56mLC1Eyu922We4XRVazlVdOLptm98YYpe1rq/Ze2a/6ENRc6VZVPr7T+/ReLp7ZC2bKJcjQPMzAfNo8DTJLymjb7f7RbJSyt6WUUClrrQurTS2rV/N1a0Jw63l/F62ttVWyBmp1TPtFzDnFfZL9i5Ml7ePYBPPpnqr8PMhE6WTTsfumabzsLMv0cHSyo6xV2NVb0yzdm3fNndtb8+qYglZOudpHW3tZzY7XzJjHZdA6drLlLDMwnzB/kAtmVEEbs/1mu62baxmYZbA3Yb01dlfv6npVL+9WwSZt3xxjFnCzbJeCGRexG881ZTEk69n16Ho7yNgE88lyEIusnTOq+es3212dyrSU93LxbLdm3jS7zao2um3a9su23byXLefqxmyNqgSz8jKofXY+y3bT+nF1O8gW5R7MJ8ovomwaZf+4akwty9mllalyKHu5Xu6b5l2jdhujzCaY9d3Nd8dmaKsUnK13qpJrpnPBeRdU1eUoPw8x5X6Qv/77/hvn8/h099mz8/3VPZj/nzxabRcutdqsNrvNy40v5VDKcdFWsgu5M67ZKrlqts27tfnu+uX1aLbX1VdL3Vbjj4ELwTuXQrqLLsZ9P3RDKbPf+ndnMxG8f3F/dXU6yAQwPRzKRCb1yfQ8e3zQCMw/kn+JVpuFc9a/bOrVdrV7O4zXzKOKzuq5bZxMvLXZtNu1+1t+rZdZPhivvd3a6AXTBVk7jcMzynJX9ij9kIah757992XzZFIesIcyPnSUb2VOHq/P3STLu+kDJ5gfnld7Z5wKTlm9Utva1qu/94d+WgbZQDbK3tXtrtlYs3Lb+et/Vks992ZtXy2cXoUkhFY7IW21TMpzWUP5MD6yJ+ugw6//odPjMCz9MZV+yJUsm7qcRsJpebgd+kmZnMH8I/mZzJGq2islC6BmI5hN82o8ii6yeF3XTVBtUzey0NUr8/a75aa1fm7tTeXquexNZDzL2IxeKMf1U9DByT4ljqNu8vNl8HSazE7TgwzFfhyR/bCQL97LtVWur51M6MNhMs60nXzu4embYH5wfi5jUtvYysC07mEB1Ji348XsmOVq6Oz4cWNkaMadulm/2fxLx7u9r0JsfBr/wMMM67TT3qrxB8L5IbiFrGqHb0/n+4eHgw4yzPvRSiBv5W3oZDhKZ8Ecz8HLONWOH5A5tzucwfzg/EzVyqogM6012qpGyWVz2X8/TI5JZHQwpjam2cof2b1U86+bu01sw6K6i8qPU/O4APIy2ba1NrVMudIxuoVPx/BKps9vpzIkp4fJ9OEqecjj8EyyJy0ld2G/6PoQ2zR06WFoPlxKhwOYH5qft9ZZQVCulve1yNbzrbodN5p1ln2nX5vG/MjOFbS4kZxRJcQgWpdACITkVlWtFTlWdZtGx+pWe46mS20XfdS0tXuOk92rUE+bovZPNLsWNJWLQ1hY/OvyvpIdktvMnrwgMRqppJEwevW+995Xnyw56qxBcuFvs7EHgwvVtDuVgYocMglmIqpQSuXYFwSyy+2cF4n1J5RR0knAhLjjaQQltG52yLWFoY4DPTEtXBxNgdAG6OkNzF+6/AlsFCKHMoKZOZdalEzrHbmSfXFhIKsCOoUohVprcf/mleW8yVOdtRspjgATO6EFmhlTjLBVXKQGj+Rjp3xrYaSgg8ngUF5nXFBPOze6C3ySJ3jDtJiAbxwcw+VEYE7/+pWA+cVNcBkG/Jii+phVKof90YzpgzuDnI0/KynYEWwdVdnWvbi/f9cynvHyoPI7WVVRJEkzQUsCEztDy5QVRvKxkMWoth/Ipi5+th7Ox3kH7ZyJpN6Nxex8QpT0BLEnQcXtGID/7XD6lyxXz1TLUD0ZH7htOCsVRJPDuhb7e+/eI1IaqQFaNaq0rcuyZK+sKBFH7vOW9dBXbANJYOJNFBOM50A0FZuBtZRAncmnmDtWrY8FlVysjfcWwa+ImJDK7ppMEuDsTtQ+Cr+SkZMv7F/04cxVBRCEZDAuXNwL1ivbZhUPws7hQq30rBTsxdbk6nl6z9mrnKdMvinhjBBCOaNoAtxQq7kAT/EsKamTBZQTVsh0yTSfUEoXfnbG01ymvR6tUJcp+RwyF7jryRTRsTiheQPz6bOVzzgEk1V1JRnCBgWMdV+1LUJnzPOzAmR8rfX+m+FONekhz/b8cKj5G55rEWssZRMwU1ZkgJgyunzF2Ppl0ynD+TjmliLr9PGUbI21KLR+zqnze5qnGdbo2v8hXQ2zox8X7OTD9H+DfjcwHwfmmVWfLpyrto2ZsjTpiKSCj3QulL1klUiZ024jH/hBPc/0oRfsXmXfakZCCyyBJ2VMSRqqOCNmbh82uaF3bN2JoEp8eDnPeUem1VPvwNOJKRXZiCTYS00Dkks/um5KktUNzKcu/5wRjjX9AjPp2ITragf59I3qwmJ1sca28pDKDQzq/t1OnGtZvdVSHtSLKvISscTk+E0ZNdOa5kuAZ9udU2U2P6bGUJMAmCXzKVAnFgaH6IcccrEovmExhwQhlNLLfHIjSLu0BewvUfMG5pOW/xaVpqaPFkLnOZNVCe0rrUx9w4tpWnz0w2YeNmnDN025l29e22qo3zJjSv5dds2XLYjZUPdHg5IUU5mBpe1QemX6c+rYdoYMhmVY+tgFCgNE89IFMrGBOrWzu5bak3NA0V/8gvR0CjdmPnW5h/kRsYHHypSrpsqFbljKHYod8v20GIlCWDe540N5/7pYmzVRUuu/C9JKE+ctZZwvyaCZTBJfM42oyVWecM/z2RExY8+AWAog50DtdRNPS2b4IkffSgJfLf7kowujX0yg5g3Mpy3/BB6JI7DEbd7K3DAjmMzS3M/wlaRhoUsu487aQRWN2/UPd89zhExuDl/1OodjMoUBNemVFDErTdKpAKsW0NPdyLpc0rc4F8vFhcwqJHHeUsuOAuUp3pBBijnTLzvnlySeeOgG5pOXv9Vc1t8CS5RH5AirBAwQHFDrg7FEkdEv57HZujGM9secr80/Hu4e0p2U9Ytet9L8D5gcuyDuCoGYyoRWGgG1sBLk7eZpGWLfNZxCUNQbcNda6v2HcYoJBXc/duHac7fIK4n/73D8DczHLP8C3ynqQ1WDVlylrgW/WijfDuEdP4pGtRKETaRDi895lFl+GMt3O2uq+jumWxGbP/A/0lBtlsg4KLQANMtlxVG+tXVDa3KfUJtgotMvoPZDR1jGvlBkP10Gauwt4xnZgnq3U7IIN2Y+aflHGJ+61hrCyXOTeoMwMfJGl7lzozNie25bFLzZknMBvEO2YZ6d3zpZ1TXcr6YvD+UjXmZQoNPsU+NAgOh0/lkJLdOALdIFUB1gJp6mCZ5tCcgkjB0R0k1UWGc7fSCoUQ3+iVcQvsvp81DYDczHLN9TyOypNMK1tMggKs/PGgFDwp06qVJJDRmqgGAq/MmY3Ulr1N+U0UfBdgbyaGw6AMzWSFkiZyKRMvrC3zEei2rU75fU90ksnUGDdO8RNOc0TBe4orkjMxvGIrI2dmfjkWecOVjQ9Tc3MB+9/D3ly74XxCRYz25IJaImE33dVyV3MKjck+2EdlLZ9XZ8+KZx7ebIOs1qft8QmO1ulAOzjRKpZFJSX0jgheBuX+NaaT+BaXZ28UhkSUFTbemL9rFni9gy20DeKPhFAg11J8jmKlygmqdkdQPz0cs/9JC1YySm5IzbMzwM10xqYFBRd52h8kLg5gFh0P/Q2fH924fZInhYllV8F8G0uzZvZCuLluNNpELIYVWZ0z5hdV1hY5TFYgHM/ByJGAhMmimgrLKIGLvEXhvtU3RJbrbYOdMqfB6+/XLB/HIO5VYPB6HxaVcQOEoUXEkhqYPAXvRHvd6YXpSFoc/5DGb6dy/tYPr33UgTeEz2Km00U+1w126MGrViqaSLXvPs2Pd9XR8GYBn7S5sV/Izzi9jpScLQXmsp9dPJvc5xxCA29mJ/D6IZgZ6m2+H0Y5cfCLi6jmAyTr1ySXqHR7+mCrlxwHrbUIQ4IwCGV50f0vrHvw6G5oXWQvAGUtueC7XJ8lEpplBlYY/xdj3QXNf354oMrYB0bhNwEFZnuh6VDD4Cdz0Sg3qOcfYn+A+4TiDrNC492aKQrG5gPm7507EHlp9aBjTRrng8mRb9171Yv3FjOlSbgcY+Bkjn9K6ww/1X9g411e7VWuAlrJTtw7YpOAotRBebAdvh2rZHed2tNYJnCXTFQVGHx8dhZ2J6Tkea7fXU65mj80wfO/Dx/6eZw/dmtp+YewPzUcvV74hAsRLWQCanr3YxBq3TwFfQeUc+FJb4sRzcZg57czfq13flwFu/l88FazaN3hf7bl+Y9Axmc9LQz2AeRAyaIH1sFqbz9gIjO4Xr+DodrgVKPdQRikLpaZzLB5RjGNkpx5OwwLi/uoH5KDBf99+imh7747FmCI1KcRbrYvk13G3aIquwIob7cGm3/2HnCnbcyI2oF4gXA/sYBMiZZMvCngyyOWnMkWS3Z30ymuKY6Nw07ZbjY+xI2dtAPfQS/QFZ+CaMoqDRe3FyWiQ/lyrKzi078wEaGLY4GowBvX5Vr6pecYq1LS2r/4o7mgMlrALlyrJFURe5tLKXUKgCMQVkXRDIKGUrbCsBzwFKoPtERzSIHCeXX7+STQShDMPxP5qOYXhXANwjzlOmEzMfdPy86pYAZAcRURlGxRaSnoYYa8hqqQBZXLiMOEyGiCjj6GxWZ4v5dS24bzLgX14TJRZF7rjN5k7IeQ9ZF8kN4KGKBQTRIgRpOGeMPP87LmPHAQqS4cmXbizUrqNDQIfUEUoTFHjzbJoKqIamEW0IJzAfdPzdegNhFoiZBmBGSQJSNoOCRMyg7LR54WxhY4B8djY5e5CBLrL+7VUuqG0yJFtNWLnwZC/svLAO4myGIgioyJKIxTaQQT8RcJXp8pdL68ORm6kCSUxMfT4oTXZfXNDwAzECeQt4BQoX33x6AvMBx99ufmorCLHV2rRMSWtRy+qZ0XW1ZJQvsuAoQIgWj93YD1Iw1to337K5WIQSwNRCsJK7ckv7IvRUWJrVkDO5ISqvWoVTNRyuEQQYKqDBAgshLdrULDhaDWI8/pO6epg44+7g0ZwJvzDpXIiyuxOY9x+f/muzbrHXg/uYx7UCyITZuWk5axllXEq/aESIwyHsxrMCHXgzyR537+r6rlS5LmVNKAlzLrbzmDxdFAItxlUUsUvDsBkBDwBOqz031l7sCwinhwabscfEGb9myWRmx1nKLjrX4DRsWyTn9LB79PkE5kOYue7a1D8lpcCRMleKS1yhJRWjyZnuij4EtOUcGsSa1/rjzbN3C/mt7oCHNFechAsuexEo7iU4FFEUK03gZgIT9A/UPooPltTXEirNEbNk6uMlCxduhSXLyPQITe6xOXj4ewRy9h43xXZQc56Y+YDj7zcdJExlurbKiJS4IaQYfvxYXQAm2OehwS+gOvH9PAgcdJn983/8ZZv9SDvFM4p+nyBJxkVIe30j0tMCHy2EaoPOakjDBjVW05tM1xehQe9IPLb1UAIdQoIWjV0QyT3g6QaHA5on+xv0mtw8Gafd5xOY9x7/DWCyqmo77KAyxSDfpW6NQjBBvVimaD33uM01ORm8FHlPDy9/837LrwqlhKQKxGuwxBMRrLAeL9gLmSUCShIH4dpotO5x060ocUzq4EKJOgciN067jju2QaaXuzFdoQmPjCtwu3MI2A6aPCbYEzPvv/jnP6vVcga8MQAogEk4Z6n7pqht19TwXDsAKxFlRKycyBsaX+6XtT+XWIjOAUwattxTCLSRFDUVXmJ9oiiZ56CtlspKUTOgP9PCKd8PtgH5GrYXY9I+ScC6pHSGMfgDwAnV7RQthNgYf348NCGZ4U9g3nv8ZtYtcUYFJSFUJ1hA0GTV40SSD5nBhSFneRmKcXCO403st5fn/t3jVsQ/eEU0LSDP0iHUFhDNBlxW8c1wJ+ZbCLSaYYOWaLxayMDv1zESGYs+3Xyxl83/0DzsYvLLxlTUYpgd8VqhycfdL008GhJOYN6rZr+5ag1BNFcd3gyDgxNTaSZdrvk1XSrszGV2Ed3hwkUqgKbb5u6ifKxEnA0AeSY5hzwpxZb4hXSBalC38FMZ5+q4smtYixIZ07KBd4iX9eIl7oKF7Gfs/uCmPVDSWWArxNcbvP29gXjr4TsXw/AIm3yI+WkL7N7jPz92+k9r0JoVn3XwuVOr2GwJHyrveEs11S4OfW3nU1pWh6JSnYvY0DNGAxs1545wQeU+y3opa7yD1jBOaoqvsGJFLIGbz23ycr5Ylz2hjd2X03g2YKAdJo+j0uZJL0EFjYEDGx18Bevw9hmPrtq9BLJOaVPhNJz+9eNVZdYUyCCcQ/MPLtkyim28GekkAX7GGOxlOfrDoQkYRa9omJPptbZGlEL0PV44uxfYxQX1A+KJMWKzBpe/0vAEvtNWL/saxybd5gNQ82If+HdnaCg6fwXE9HGCPGldtMXQu8k67/2dFPAQxRvs1j5Bf4P/Mjo5gfmrzFy8UFlgoICM5hAeeatzvKLCu6ulsZzNQNY6p/mwDRKhLOxW+0INH/Xieps5auExoN6SjGa+91vIktyYrW4CdvCQmgrSsGmzgO28rlspUE1T7/RuC3nw9jv0P0NuhMcAqOgOZLDA0AmeEIjYDV5ci4sKu/EE5sOOtyvBK+wbwB/tgU0tgzLxRSZvl++pMC9WnfKBLYq7gngu2CXvdfTXcaGuytu0YSIk91CXLEti/R6ypFVma7zD7WlCBEOzPJktoYA1K1DNrKT5xRjyP+6HOO7pq6k+DOky8IChwY+icHLshXW1K/C2EtBFZ8NwBsJ2dwLzfmauZ+uq22zWH0z3IYMouMxBwVat5OZ9tlivry1XcsGzIOzlbdWWpAdpq4Yr9azAdg/gSencKqmFqWnA7SNlclZaYjy2BxmAigNSQJZBndISyiIZDv3lozQtKabaNRHUjsTrvYpRWpEhR/FuaRdd8DE2AGbauD6Bee9x0VarDd56yFabtXIQDbmFfFc5NWP6+82n90yet0KX8W5+eW5aIg7ZvmD+fMl8aR3Q0gHKNJNGmgXmSK3qCoQUxFZhCFou0dzOQdE6m4I5Z0VeTpE1B0iHU92M3g82RKd7Sm9GycWAO4A23b4nRyhsPeZM3E95egLzXjBBcHbIIa6qzUZTZyguzj4rl6/pm+83P/y03iyrpWF+/5YyTVgR5N6b5lzrHjjEDRMqL+dSE6nPyZIwVd7pLbCTQ7lDinQRCW57ogk37zpiBKGhfRX3OrXygpi8GILNbmyanVonnwgZLEk3hPsYCu+BnochxK9x9gTm/w+zt5WRxCpiISGC2tSxEhRi5NWfze2b69c/fPrb5tMSh9Dzw1tGcrqYB927dmDkmgtQTpASgYCNRTDztBYo63nghbZoF8mSOQyXNQkFKQTMXNKc/Ze9K+ZtYznCCZAAhtKkSeXudu9Eu9y9pe6x3F0u6VcFt1x5wfLudJRbij5GnXGnFQ58XWxYeJ0TPT4QdPOSKsD7c5k515L/ACEWXEKQCA5n5vtmZ76ZXALTGU/OcPjBZlnX70n8oYUgmzvRc0ewLiisQJGvA8RZQMsHv+uXx99OxvyeZ25RX5QoVEijZttw7VlOjKS1U9HbT7ebdw8Rj2ol+zKn6fRPk7Zo7aYvomnEiGURMXEuEMbGWWiBh2jhhOcQYjXed6MxqUTflFEqx5BRSTqN93J51pZfsE/kILL+EDjzB+AkHfcoRM2sgwTqLMDoMDzc0WXDtebJmM97ZgpkX1ISiYiLXJttEflc+fTqHnIee/txZrYlwJiqTD1tx0z9ulxctYv14w0FV8MImiXZQri7iI52fiFTSTNIpEN4BcAz6MiA66Jem8plAmiWstf561Yd98XyDKt3lmSHDgz3obPLXDjX8YgJh+KYOx5ECMP2m2Owbrf7y8mY3zHmML4OnhBzCx+9Xm0cbwEHqXOZR+r+nzPsBEqLtFqMFgtr5aUfz9OLm7ZMqFSEM+JZBtTkLormPZDUNtaZszamgxGNGi7DIPRyygwRCV6CRz/21b6aHKP4wwEy4Z5MXoBJIyz6DIolQEq4t5nzR8DKrstwkLfvQ+gPX07GfP74V1qbivDOCaQGwEm2yj/WgpFZYRXjzUYJC4emjopFkhKdhiSmP7y/V4nGyy0AnsIHCJB5FPd6pLsd8H+R4xRYBAm0zAlKVUhsjjZKLIDMGp7Nf5mk8ovVyxfAPnoW9d47ToHk9IijIeg7zJP+EdWInWjhy+HiA9DRbxW9kzGfOr78G0DY2mgAj4tKgA+kq+1VSBTJ61ppezX7RyoJFWmTFOdSUzZNXZLJV1eXBMAqQcEYN2x284Bf9npqgutzCKmovsewlYtLrOrJSLBIKyAoWAwSdDfdm9d7Vn1FfJNGkz14eE6AdAIKY9iu4OLeg4d6BtTEenBK0XfLk2d+7/hfMOYD+IuWWVpxoA+mbkiu+KJe3eRi+vYTw3uudMs2yUZKOtf9mE/fjZKoriTkNoGjmUAhUKhprxUlDhyzixjH2WkGcCeXWAgCWKupzC4bWVeEdNd32eIm9MnkBbBJS+f/Q+HhSEA0RX1UjPdAL4MQSySxKFzbW38Qh+PJmM8e//NrLfmqBo5fK39namAUyqxbZVO9+mRj3dZrksAHvCBJsSJFfm2CMeo2q+kGUA1wQbzi6N23rW5GUWkHKKuYHmyoJXYI4VgZFt2neVOZJs6X1VEdan9si4CXpKna9aLHaXq+ywmB1MlEL/yjAAg07OcMNtjs6PzyNAX27PH3nCrBaL3R1BQuX23hw2Sf82nIpW44WdjrVaEFAEzZfWK8sPP6TulFw9dJCREWWQPks2BxOY3riZWcCY/iwSwFcCQtduWhaMUwjQTod7WtVsr/eDGxk9l8Z42CdMkdiw/CsRwXaIBT4r7HDEI3ROwA/8LGwYVOuAOwzT+eLqefO57hCB9QwboxpopEGDeE9w/Cd1brhgUm1iHU0+n4Jp1KJzQjm8tqfVHcf1wVkNkCiuw7EqwX+NFDqHSWZZZKaccSeD8uW7ACe+SH0XjNzrfNtpjY1uxEul6GpFoGD/mUDFL9LXqh2wfgNkMpKHhAZfCaFzswZu/D4evJmM8d/yw9RW1ZTlJEJ3H381q42zXqB5NVEk/JeZk3RZmviUxpUdK8NG/WdfFDsZUSB6aBPCCt73HrFDxiJ/jIoj6mkQMroZRwKoH2QLAFvoloqxTt8n60F2b6h7CaH4LEihP4Ic6QYeWHCybAzzkW9BDYoj4GuGXI9rufTsZ85nj2GLeaZzlQdNID9qnUoskovW0Mk3JWvU+ZvV3bqkxvKLamF/V4Ws2S9dW7pJE4Y4tLbbEzIASsubswD8Ax20jSqtIcrIMtmwzSMaHQEFUAACAASURBVPbJkxRC+Xa7KqznbXGkSfPhRbI+7glYXYs9SvZj0MaCgQ3DflV4LQYW7K3vwTOzg/9wMubTx5dnnaMQz3K81rDgW6ZaXswTdb6ZjaxmVX2XxvnMVEX+MdeSnBMFKLZ8VapP55UEmIo3yUOLh+/hCQ9pCc9Fh0U9rQgWc4YbTSCykDMJ6n1vt00hpp03rwNfjY7tavRCgAumshfYQI1OyNkS/gguoBp2GJGAxgSUxbwflL5PxnzCmEeXR5Ce6DBEyeKj1W5cpUA6zq86Op+NR07G96vVtmikrYsLVc54cvVGJR9nEj0TFRDBlQJuc3M8CprAN0IEjd3sCoMmUEwBUApwEfyoVFer22a9rHeWFbs+KT78m6qdjZjozMgvYmdDvOswsmIJYwc5OEBW9hCCA1bgRb/718mYTx5/P9gYgl4OdMBi0Rx7svLCsnJh1nn0/l5euTef5XhVfyapMlVNyi0xYjv9odxqgowQdYG/VQ0AeeIQmQMPFHTQACJUsDRCdExRxBTCLfa1wxdjdDl6nF5Od4tidMbNa8A+7kAlvAPh4X3g+iJwzG5yyGPujijK5zDgDoWhrydjPnn8LXTL/Y4zH/pO9IHReFGNaMpLaggnxjV1bqrt7cPtg6QNLWS0oVx3zfyV3IAnK1SyFLhlGqmmJYMwF5bscfCrYnEeM1ypwcG0kSeDylOiZ/VN3pWHaN9MflH1T/u0hL+QhkirwKMs8BgJD6pE/T1gkMUbGPi2HDjeo4Tll5Mxnzq+PAPMwT1nPZZxFrHfS5JcdStlo4SX4uKazWzs6eznh9u6KWSlz9/zWLbV9Wy8rqq0GYJs7wlGWm8VdsJrCpQE5duqRFn0x2HQFl5Tg+aF0cYU7cgs29H4ei9n17bXSgSaE/gdl2oEQDYAmQFYBT4dAzKzWd/hrtxO2GP/f/auprdxI4lid5HLzE/Yy6K7STtz7GZruD42m5QzpwVbrTR0JOmmZ46SQq5vgejWEMptxxgjt40dBYJPk9siv26rNDklnn+gY8EfMPxUVe91fb349QTml8DcY63RHo9xCTepuUzlvrK6HnQsfDTrxj7LuIr7rm1IFqnsn5c6W2/ra/+68kVTIA8FsplhIcuWGbbiQX6k0YTg9FF2bLZkx3MMlFMqSKzitokrR+bnTrlux0Und+VSBrohtKjHUuchWFEKItwhHPdLS4kXxmTgDjxzF55+OoH5BfPTAL4EYRH3G0oTJUqkYaRC1YJ5AWCcvXm7jAbd9h/bIk/O6Xdfu26y+uUq6s5U3wCYnxNmBvIEdCpuLkA4KQXvJB6FZpkQFlnOtcDHPTpRzLN2fLMtl+n2zdeXlk6zBdClIDcQnTM7KCXBN3H4HrdKiyPBlZxHwJQd5yIdxx9OYD5v/v235KbvdJOhCrDl4hHkoROSSvj/acc1lefbNj+Uhe+beBVH9PLMdnF+W0fLM+VVUSiKhdDRoOKXSUVwHoEgdc1whk9JgSPUeL9Plxk7HlbA9UC71V/z6cVDtV0BQP2rp0lnP4sYJg3LjigSUXJqhcWttfBxEeNA4W+ikNZ3JzC/AOZX00pPf+wh0xFryW6wpY+ELPJSE/CnBLjsz3HNW9+1VZG1JrOFVtN8rrIP+PZX6Ewd339MimoTIusRTFxmAJ6pfQUKU3y+XqM58xSjcFFQdRk/6ffXQ5JDhuTxajcUSg5YJqMiQDSGX8WoKCMQTRQ+CBxs1CuS8ki4cfGXE5jPg/kQBTnpbn5cKwKo7MyTTWpnGA3oXbxsKvtLY+XbH3v/UZdqc3UrfBaLORFLX3kSd3Um8U2WH1+BkgkuMGCNhmyqcJpMlkRDzMarb4yRoipxqVtxRdntP96LK2eq2QrUUPtqXxZ0EJzh850B8gvZEUMt+iruoQG+fHHAYewywsrmTycwnzU//c0FF4tpcdMrHgGL2UtT2w0pLxJIewkOoIxmsRtu+rZXE7VVc+tlMZtnYt1VHk9QV0BNHB7bC6nFK36fu7gY0h0AExJmJkgkMsE1KZqR6oY1Od+Q64drNVpte2HopDJmDtGdH69vSqHY+bGwZvDwDehe1JcXjxB3aUllGnbfn6bAnjVfHEZjMqMMae8b5cZ0WBg1GrW55oZoq8/HxD28G3gPbNb3V9tkZpd7beY5Wa+7RlMsT0M+AzRHcyljHNVVuP0Hm/FAm0DqwzUXGa85j0ncpEwVahlmLqt2apKGyb+3ldQipnJoo+PSWstBZsYV0J8SjyUfz1FJyOEXj+CXNBEytePuVJx+zvz0mw0yuSyxhljcfMyABaU2SYWc5bKUTHJfWfuVzibLs75qe9lOJuOyrOT2OlmvfVeQrlCJw5aR8WDOgc2yiuGeNq0y9vn1QGF39XHrWlIxnRNdXPuweWP1v+YgZ5N10HJSbbwcwT0tXgEEuEzJtHVGMCBXgeOKMGoukNNSZiJQtScwnzNfvvwfsBblRDAQ4mb9fbYL6ZikRM6uDIu4MiFehEfidXd2r6YdK0L81NlMbPP5XQdJU3tfT3K7CzYdec4ENnAdpzALAJM3FYc8GOc4okkKissu4KvvzozM9/PFdtWMPK6TKjTjJDdlB5mRwrc4oMeQbtNRMG6AYePJFBosFRI+HQCmXfx+w/oE5h/MvZAsDzQIMQZuJ/fnTy6UMpqleSndHjRBYDyVm+is7ou2U7fO79pR0W00v7tvu8J7v5rndhxtumM5eA7uVdP4zJPhLH2VEKrjd5AvGSuyWEEO1ezVe8iKj0n61XqaGgMZOG1fPa6NjZUEZwQaRkaIEyxzRwYk9yMeohdGosZhEIPNCcxnzU8vTBavbYiCG1xQAnitcwYCHDeVWAzAT8vLjag4zeer9m17V93atVuPNfk2f/2fm673vmuq2bl1LqQ7ElHGhPLHwfcC15UQUCoZi5f86KzVRKljGeyX2kwCuTro+OrRFPVQva4PRW1sEWHJE7JkKQA8TQeIGjmlwVBxgeKmJIZQChJ4/P4E5jPmE9dvV9JSjpM5509mPKvHMioH3J8GgsPZp/O927SgCz8WfXzn5/zD7G68MrGK7266tuvapipz+FnrRhWB+iCqEaxSOqbHCyla4Vljj90G2idAmHAo2zTD5NWwHJX0IWTTi1Ko1Hjq4iyA94mMGqyc4a0cQzOKLS00Fbjzn2BBVEpgQL+ewPyj+fLFnk7vQfafA88YbXQ4DKZzQwQ+ICXD9S7me3kYgIJGbV/18b1v1YfZR7syBZmu34Ja8b7JAMzgrBsy7A8hunYJZk6BYLICFwSpDa61JIVqilQVuqZNSN7t/WKWb6kjbDXQJA9JY0nhjMFuWynOB/RRW2Jh26Jk4dzhfU4eicj+XqA+gfkH80EVPjo+l8m9xRmd3bd5KGsbu7EEXjvyhT2EbFOspq/Vjb/xnvSkIjX3arr8DOYKkLAHEJkDri8g1Ge4rR+PmVAlQHcSrWKuFT2eGSMZJNQPY7Nw3x3O3vy8vF07V59l5qFywQsS18BzwLslnlWlguFhVaBQ4JJgY7SlONgCf+wJzD+bn57mDUpC+NdDIgpjBsr/dm0fKhOD6cJiN+DlqMmtWr+eNt+sv1n7pFcFUaIh0+6mbyHQViSJsOIih5Jje6yn0SPWLWnCG6CyFd4kV1wf1+gxDmBG3aJduOK/Q228nUYXMa9DiIFD4y2yCCICYxBoqXCBS5xn4hm2t9PFCL8Wh5uoANc8gfln8//sXT1v48oVDQKk2Sp10gScIc11FcxwZMYlP4ZaVwFHlPlUUmPSeqUsk1H3IJreidI9OBbUvdjWhvFrtsn/y730ptjdvyDDhQcQaEFH9865M/ee07OmaQKkn4HaHvL2HGJT+k8hY2j4bXLzJoM/vaqSZX3WJI0+iZZlK4mmFYIJcK6Iha06eZY+ofEXgGl18KFDtYnSIoFGLX5sa8daE7BgoapOfyDte/dVi9H40/I8LWS8vYuNR3ikSp4rAlkdLy/5YONg2Rzbp2Ff36CCLcZtluXHPfO75buW1knZrGsNQYWSWKLL+Wb8EmY0cyHcBl/E1342Ibvk55o19Yn+EK2WG8daDWDWj0Bo0Z0Y6RN7IiiGGRHUwxzkZVHnS8YYpRxVpaOyiCzmq7Pxf67yy1CMsvT2ULtZ4S1nbdGxEudZAq5gj7QzpRSKMFqc2yk2w+eQatHH0bOY24nsCOa3y8+vk2ruQfmYNKGd5iKfbfI+M/ppZSxsae7Nm0yzr052EJB1XScats1/jibBKlqsmqYGLGteKJ61vlEHVHDikUXEBIM9gpwLERkDBw0wQRZU1zKeuGp68/Lz7N6NPtlqZZx5JtvS7aXiJ9jWJ92hZ1Zk3MNmW2zPBkrEFLbEQ1iG8MwwE90xzX637FMZlRQne+rAiNQ3B/6TMSNRGosZob44l/6mbxe7YqUBzBo4kLx1HLqM1uW+WZdN2diB4vbGn/HewvkDLXCoFk3AUJbWi9DgNiD+BA/YIZ2nN5398NrEzxebuytVzdRN6/nOcjYNs1TanMmaoNKQ5eOlCQvhLxsViRR8UYa+atgyicq6fx3B/A5MNqqWVqRJJkvXf+2Ax/hbs4kTv3sGBvJ/G4Ne7fZV7da0anbrqNKBHK10U+7w8L1ex1Dli7Z1ccgSW338VJGU0cCBbGvh/JfHA0BVz5l07Eisttf1rJGz+RO/uZMiL1o1ZvL0rshSeoNtJRqP1qMQnkrwVBZJMelYnlpYp+AXAxnQEczvll1QRaLooAJk3jzv+60xrejVeKTc345b93U2OLD1r2q/S6S90Ou62ulFGOgzXTZ6vQb2VDaFJSgTT/4wihdgTCmesred0kq/yMfQICKQeX0pqvN5Mk7gf3T5qh0JESl+hRqoic+s2oY8LbXoOPEsbqsIr9DQR/Ug2ogMCjSwi+KQ/T+OU2DfLH+/0SvSzTMxLSLtBXmOTmoqt2Yj499tWxvtEtCYJh9V+31VLnbr5sOuXsCLEy130b4ZflCQTdkvrjEpbpqWLdDfD8eFOKEqsjSa9cnC0WWkVZG+v2Z/jy9z7268HZmpmyaChKkKxGQOUQhkh1gSxTIYLec9T8pC4AGQ6LwAm/cCz4ogjcM7+3y8nP56+ceNFZI2Tu3O5BNL2so3v0DBSPMkT+fvoNz4Yrm2PWt2zWJXrSv5YaebJiqqMtlpwLauYAVJFPIsgDncJVshI6i8R6MCqI8aTvQgKIPBBbC9eBqR6cf5VNxn1+bMfrrenNiEpOhxLX3FJVaUng7w1AcvWWwvVGibnFmDSNGb0EUkyBHM78FMcXySWJSTvEPjCmK2h63wuHM+cp8Hrxi0Zu/++pdy/UiaMpGrdRU0H2hRV9VjiVm2risZhBSP2AzkaPSCp3SO95h4Mw2EFkgPpTEtLRx+19n184mYWDeX9sHVZnR7uNo4FyxqlWdn3rzjJ0vYNVlVhx1XgmrUfEe3Ihu+E1BfYpEJAW8J7ufHtpFv0ywboTJX2AqijAqgSvT753yW0slF2NFzg1Zdv6A30KLUtQ1Ztm72paz1qARWW5fNQIAquYpHJBNb0wOYwyQCgQoiYKjDhcqzePgeSQu9F6NT2n68ysar+9uenp2my0w/0euNVCINM5v6yqoDZjPbwa4+Cs8SOIDNBzsHILHwZglUJ0CNXPPrEcyvl3/gjs5KbXfYPXWuTMfCvGcmTnl49RSL7TtEs3+dmaZ8SIpmvdgvmnIh6/KkrtZQYTa7Acwing5gmm7DmbCIomSOznByMJsevFSJdVfQqPQv7rP0Nrut2odsNL1ul9lJx25ax89UkAde3BGnDmeprSZFpqhlk85MCLOGhiLM1RbeuhAc8TM/HcH8FkwaGw9NR4BU5NQ3XeD2UXvbu9S9m5luMI1BN4q13uu6TJJyXenm8qFOmmbfJKukKatGJ/PQCXGo2XRKpZAm8XPHFtdEh9wpKBIglPWWmm3jl7F94xc/uIV/b9/0ur/027pzxh2zRMgCWzFZxihLEcA27BF0rkYo4Ym5h2BicRJgc1i2/XwE86vlf7mMO+qFkNW4MJPAdFH8lE+WxteZPfjmoXtM3/Xrel00SdWQJpk/vl/VkF73jyd1skMwnfmchkLgnuk/Q0pkgqLvgqdkbQXeikBVAhUQjergcMpffuTl+fTjrfY3sdw63Wh+KHPvqkejGyWQqVIIaI798Jk1qP5baJmCYNrsrbGIQtmq/PwI5tfL341qu7M9f0NlQPzXkd0585c/T6/yrmDCbPs3u5Ft3zb7Nd039aPcLfTDoioWsHmuEqCypWxWVGvPxpZbk7mdQv0eCCEygRxbBZTqECeFAvgN784v1OFvk+n4I7uVtpFns1GXRrkzHoVQ1YQpjyfYzYeN8Gg1xYUgXjRotbEi76DkpBGaH1HbQjmxY5r9evnsRDYTGsoSdObb3q3Mx+Xzn/7tiuc5UWhI8+bybQ5NtXCA+twkuw/VwzrR62q9lwMF0pX2tPSGbtZOuflmqE68wPKA+ZQU/VXjiMpYBvEm/dG+O59/Sm/vz28vfeNcnl6eTybudDkpfUWijhAuC8EyKEuyjOHcA57tIhHy4rwN8XKUo8hFiJOe3a9HML9atv9j73p+21aOcBukDw+5tUBPve0uKb0cd0mG8alY/pCSU8HVyqyPJEXKPVoyCd0C07T4eCxSC7y95x+JoFNQtJe+f64zTJM6f0F7kGBYWhvwwR9n5pvZmW9MCwd8Ykvj8i/dhuOtz8cfl82DF8TDspFhIXR7dxtCGrKbpJP8zXm5m7BN0fdDwCzzvOS+YxpAgFDf16i5ALIJfhacKyst1LSkiZ8n4Zjct57VBOzZ4vLu7Xob2OZs+mHqRCkJ+WihqDUmQFiZbCj4V11TXiTEYNJEdVMW2xEWkQwcYMABQQjxRzC/Of4ShfDUM24QYTfgCM8iuWXB4btUzxxqD8tnB0Tb7Q6I66TfYDX2/M2uCIH/7PIqzwHMEjJIU+KNZtNC6m9EFLsrsVTgZxX2GRDISPLAeXlj/2l2czK76S6zZjG5WdiOWj5bnKqUX/vkAjLUQAiiALpcGMOINC9ymaEiBjVxvAGfD3DCAwnCW+ufjmA+PX7iYYh1Nyxpt7ZtLlXtKK97DgwGgpM7GCbegrWvKoiWRbVb92x3u7mtinLT92WZZ5BoVpW/9hOcJTjEimo6DNdaaij5FOatH8owEbPxQ9JI+342voteZnMtt9GqO5Wr++VWp06dT0MADxEzBMcFnlgAwhqS+NziF0pr2I3LIjXU8rGDz353BPPp8V9I/G2LKC1IbZ9dX9TxaGzFz+JulFKKdyb7PW4Nb94kfb7pEbiw2vXwhmAW+VcwyRr7a7tW4ZYh1EU0Be5SZfAroFbgaRXR1vTa1pHX0eXN9Xh+E1w0ps6ay60rzc5ZOpDbMqOhxMb11V6jGSqUSDH4VS4hRUEuJTnepMihyUu/+3QE88nxBc0iy/J9jpq+wq0nInCWM+Mh6EIPwNzH3X6Pey7rzW2/yzbVBkAEGFGxve/7sEQ3WxYl5I8Zatu1upY1JWibKBFFGZlgA5BhmTKoPRWqt9dnyZnyH7zFlq8uYshd9OrDmI2CaDlPI5ujsAVkmjbPNY4iCHgQ4A3tk1qEgpEGOOepiBScqs/V2SOYX47fZ7fMn+RVSIinovF+niTRqpZ3qTIvcITZbe/bQxO3D2UFEAJ+ECoB1g1+9T1Ey7wosUFvzZNGxHFtc6/FxX6Q7nPpQ6SD/JWYK4BH2pFxPaV3U6vbv+Jvkw/BKj8LZxM32br8VKo0ylxNWQCOVlBOnQT9LMcaEkEpcPghw03kQ7GwJth+oPT/G5j/41u430P6WJWGZYUe1/X4oGjh5rF3t9JmPnmvldFdde2hjU9vc7/fAX6IIX7AzwBmCGx26LZk6zhy2ytF0jbKdMSpFSaSMHtGQs+pPMVl+sg6Pj+zosX9VfA2+82Ujk6KZh6k29iyLJrG5hKM1zfAvdpKqDDR4C5QeEYO+8Q8CJ1m5oPPpdrCqgEDxnW8nH56/F15Xq3DUihwlVS5XdtcT82Y3ktjZGV9lhO+CXR3qHEMYTMAePsZz+GFu3CxFFSVibXGjW7gAKnivoFgIlsJM1+M1rM8o3Xsu1eLu9kfH5vL6PvV8lWcstOXI8Uvlx8NhyvD1+YaPLVgMWeGElSUVPlIWtVQjyVYUgplBrZq18OAA7V1ewTz6fG7MjcTHx5y4Y9KYrTxfr86FSzq7DfOwskBjPOdHWtrsz6vyv4/Vvn1VZQZxMwqr4rEypRCwV+KEyIe9l+dXFFrklXSmsAfykmr/BPHVct9u5zH2eJDkJh/njoOvVx9XF57PDU1QBbbwsFGdpQJB4ukAKaBG4o8Tpk3G1qowTBZ7HKUBbOHbssjmF+Oz4vSXGAzeytExgwkpKaTxlduc+4s4nefDof9mwu7NTfleT842U1//hXLXZ7jvqkCwmbKQ0JnY8Z5oLUcCu1GM6ty6oeheB+ZQGTaWdqkB6ID7/ky8h6m1HwdmNy4TObe9UoFjgtPwJm2o0zRiOIejAKCKKq0IZkyc1/wHKeRBpl3qTwEsz2C+fT4rPJM1NmJG6Ep5uE6VmYaQ0pYOUHXvfjV4cWPfXIyOi/Qud5WVbX5r5fdrQFMJEBlJWWYEZ5wSqaPWirsYHdrbEHAlahmGpHanD46rmNcBZbaX9ytrlJv/iqQYnmZnLLoojHmLqGW0QjBXCUYihiwItGRVJBdUgiWVEmUHJLUJjhv6+GkmP71Ecwnx7+viUmBHwKYselRZehYO2tpEbcf/bXb//T92eG8vx0XG2CyAFo+MNqvYJYAZo5utsokEFrix5x4tZ00kFNkFKJxHpaKWZ6P0+6Zez+tfXdx53aTq/ePS282mRrqMslfC1LGehaQIGKN8rjX2EPzA2H5IKFI/FAS6Qk/yyHVFNQQChd7opr4z0cwnxz/IUPTjuApb9XZVZ7ZRMTiZiW9u2k138nm3QuLA2jGECh3FdYJnoCJBKgoCoyZmQzX1GIG/Oe1LXUkOHjjTZlZ5oIpoC5WOJ0lnXFge7OT3enL9X7hk9EiBTCz15rmdm0tIM5C8KY0pCg5gno/VuLCNw/SVSmpn2UMGRGxqQXcFpytso9gfuNmWVWIxqE8ZnbcZFSQ2Lr6m2k0dmX1JT3s2Q8AGquQwt7GXb3pv6QnA7pgl4BmXuUXLCzTOZMeB/fqxYpau80OtzcCG1KmT4Xl6Si9Hs/Obpbbk/u/FG2SpfPVQq088kqr3BJiqiywSJvijFfEPdw1xNlC4EoMAkQM9WayQWCICwL2S2xbGUc3+w2YWW4yEXHhgrc9zOTJdsp1mdU0LuRmZxzmm4HooD1e/PyHX377T4TwCZvNP1tmnkGOks4lisvGisSCFxWAmaUZFx5qycRKydhpvMflPWle7i9/OElSGV4s2xVxRsZ16BgiVbNAYHNIFP6bvSvobRy3wrs9di5zKdAzSdlO99IlJVuzR4mSkqtoerS5laap+OpoRfhWWFbqTm+LrFXtqZggRTC97KJYtD+vfEq34wDTc3swggRREAaBP7/H7yPf+54TlhhmjQsK3tEkVb5LsCNFaso5VP151He/4YTMGcwXbHbFZzChYpifFzqW8l4HbbZpULimZa/RgNkR4Lv/HNb++Iu+PtGZpakN2Mlo475d7ZXvRP6gE0cdlEeXSyUS4aKzVOETjfPLxbv4l6yYvNPlVwzFpJ4cNqP5mAqy9w6RcDQ4B2E5jaVTJyJigvlObRLFGIzSSFUGXplD67QDPZIyP6fZF5GJ1cyT0AuAW4LDB/3VDDf5raTehV/aYYPsoEes7//8vPbHtydgAo4uNGsTRQ7V251TgbIoMCsWtYVj3BIpFAtHTSWPiwMNUP6b+YekWVyTbNK4KL4I5Ga0H8/ldIeu/SZEAs/B/McEYL84jFIgRhKMoISaEz2K3N/w0dIHYz6wuT2Defr4E4rHS9iefB5QHrdU71UeVIGPL0i5mQFuLpXadd99+bz21a9PCJAFMB2bLQFMrRxt4U6yxsUOehY6x2Z9Fud8pJgsfAQXKojMJ3O5D2kW+0qNL7xCj3ZZI0d56k2DZMewn4hAjCA0oxZs9lHquZyRQlX0eJNi9z/6EfehjxpFYXsG8/Tx7yRau1fOo4KFYqRZsacWh1mQxxcKLadD+EFPQvfNz2s/vzgB0+VYECxWc6NNDOWxUsj4ve3cT50orTPsQfVHTOKDX8idR3O0uis+HETqzbWaXiyLiDyWB0G9aTIPUeMSvge+7NyRH7hAGfww3Zc0Icrnq1E6NPYS7D6Xgb96OoP54qA9jbcbCV3JbNK2PE1aQTdstgyiq1vmzQbAoG+v//Lnta/+8RJM6M8sDTeVSVJCgkaK5Kq3ujSVLTcZV4GA7Q3HTTzMyniMH1V4jepJHm2m49t3NG1smEcrH+8uR+Ari0MRUBeazPeGcXGCe4KQBOGUK2PwCN4z0K/gBIwpzmC+AJNzW7VOs0F0yoITdQhTnN8zfXGMkjcAmC77bn38uPZXJ2BCu6YFMJEDM4YKHSHYdQZ1QWVlrVLzyHeyn8ae780n4oDzA/oQ0Ou6xtSvyvLo+aapVk2c7LFYji6fBz46nclxjiKX9SEqDYtcdqWKKE0wKStE6gDFaSym3v8ZmP/jW7h/8phr6eLBvYi5nMjHcuItlLRmOe708qrvtlanddl///rj2o8EyG2NcAXmMOUluCFykkhWHLYawHS0iW9o+B4FeyZiRz29JhHNZIGL/IO5Z3Rxm1bWy02xWTUJu3MKE+7HIRppmJPYpdwopMwpJq6GciJVLy/YksRTzLLvJKWmyJO/nS+nTx5/KlWKXMqiSARt6+XXbisrDP66i2edDrZOVDqSU6/7352svTqJTBeWQx88d2wWY8LisE1tl9XalKmx0w3HsuGIOIaKPX+y8+TNI8J3B31kZqFIVQYNnyxVsySLWjD6sgAAIABJREFU2FFZLqmglEHpiXZsiboEixhYSyMTwce6UjTyAzk/6kCOb9vgDOaLyExrC3TVwAzMdiLCVhhvrxb9ctZXAugPyI9tf1rUeHESmTXcTTs8wXMNw8zaJuvBsaJWdVbW6RJjXEhKVLjDOGcyvo6eoMW27rC506h+kzwkiUqlpvPLaYiIx+AEiJJCEB46GQKbaAwFZ5q49wc31ni+jZAwto5I+VxreQbzP2Bim3XYS6HHIGjhziTcV0E9N8dxaaYDxynTsv/29X8Ds3R0Fo4OUgtWQp64go5Nk6ZamwwuTQIaS8T8uH1iuJ004b64+etvd/edp/8QoePbzcNNrGcTkufJ/nJOIePDGYYHvv0Cj5YuPJ24jDhNl4aM9Ky+zd2bJJJzU7Ep1mcwX1Tn2aPvRxPosypr8L1qmTdKZuTmamurq+FmJHWB+f0PnwQTDnnM4AQEkRmjwO/W1b+NLiOemRIGbOQB9RqNYQYmO9BmQpqbt5sOVXcEddOq+YZW+0si/Zitdh6RcC+Nfadw2CjJgbKCRTSKaKnMcp6p7VHkikCBVyQXk9GfzmCegll2Wk6PvpZBO+3cRnV4mDys3urbu76vts9guq9fnK598/EOzA5Q2oG98ksx7o9r260jqCbhukxrH+OgwQ0PpY/FIdxdvr/Mhbz5oz769YLHJT3uVFvtV1PPDwKeY9+jg+2z7wmYaJMTI12KlTnGEXFrptW6RwHhpryZ2lXDxRnMF2AaY3F+ROOYBYJkVrlce+D5+L4xpXquJth2tnv1aTDtczUX0Fljk2bdH6tt1tmN4alxYJZHjrxW5oTyyRON3j216oN6OODka9TNtI+TcWJyFNb5aj7Zh44+wUkBWOVhFjm1hLjMy5ji8ZIwvqRV7dIwz7okxyi7F6MuzNWrM5inFe3aoYFuhMw0CoKnprSKBXO0uJfUDPUhnVOZ/XevPw3mcYjL0g4tJ3ht3Q5rR7asHFXhI2TWG4I8MHqSgoQHnwXvFl/Nf/8oLsfT4+zyDql1ktEkMXK1Txaeo6lUjJIGZpg44iPyiHg5VU6EaBKkEcclSmseX3xLPelvY7muDvQM5gswicWpVCx8cAqFxNftvFR0vmmsN4Hjn65zYNr+ix8+e7lnbp/vNI+gTcrh2KDKXKD2UBBkbQr1BxHXWx3hoGikz4sGB63AQkQieWqTelxlt3dkOU5m7Aanodovp0E0TxyKXCAKY0wiRlx8Blg4oYL8OJpWYnyMUse4OlsxOe48Ua7yv5zBPHn8LDf4X+xdQW/juBXeQbHYYue0wN72RlGSM7dSoqNJLwuJppI9taLpEbw3iqbiHm1FXB8rx6ng40wQIbfFpB4YOc0cChS7f66kkwnqafMPjMAJnmHqkM/v8X3ke+9Lxub/d49zK4vI22ZRZ2+5J181u0BqQFvcvPzqS898uNS0LFQ/kE1iP/hAZGpKCLCRVpfS8MwW5aG7QslftpytQ5du815xRGziNSlPr5JJTCN5OcgiksUoCDzXDueyGlPmD+0FgXSYbZ4e1YR2hrVIQ04Wi1NU3vSGVX7wzD2zMZsbRlmc5+3SauvBE5aKOlufub2nk54/ffzqC8/sHmqBulLvsNSL4sy68W7Gpa49aTVwY6JpDHh+P3Q54SaJsbLuzETaFZ4fFTHJLi/S86GcINqLm0HmWuU3S2KWO3YCoJVudHIUqxxyedyHtJxeIxqNJjw8exeg8i2HvUN7wp551dWLwSWW+M4QEwllKXBLz+qTUXXyD4OPTGt1+sVai9tDQfTjSKepPWIwjtnp2tCRkhACtYKQ1iWBvN0ykGSgt72M8Ro361WOw9lUSOBdXviTRk1WIiLLInR3mm84oJEduhcAiJEwrtmY4I8cdQz6UCqzJ1fDLkmZFg7UxeoA5r75wYCRNOclWCVs3G7zIaQFG3U9np78+tWLT9/98PJ/1trESD8dzpqA29UPZtdVqVcuoARASQCpDbhu23IGcAOiLQjHweZ0GUyOxVSUhd9c9M+XXhHJsccmTeYQYMtlvSKDjsmB0MDeWVI3c5ShKf3Y82bpIp1Mk/7NUQFqwUKNiwOYe+Z7wwYdNhmhPLrMN5wv71so129muP/j779/+r9rLZgmou6isDYBV9vk52ELrVNSllBC4AmEYFnR2G3vEV/ZNui84ZPlr6cb7vrJNJEXdDXrX9zBeV5HHk9Gw8LO7UYIVQyaHTOwvQnA8S8YKjEEfeuewnfl0XVEj2csTl2WzvEBzD3zDymJHY4bJ2ovk5YHlLfrYfR+Uamfn1u7Q7F+bCEyUMpHN+1uq1obdmkFh5Q0YVZJBaL1fRasEDaPXuUm2sKWOaUskSxoNHszX8azVhkwRZjNELP90sY1kUGRLWliSApUbkYnQ+gLb5IWfl2OFu+GsF4B/wZj59AFtmf+8LVPINilHsZ/8u3aTgzlxTKb3rx4Zu3H26ci2l26+1StZ8CUFUyNZxKirO6FVopE6w1jtjcvQpivW2cYs7BWCghAk+sPBXcF93r+eACbys4GtvO8TEJmyAlDViEQUMXRrM/8BBFVQ625f90MXs85L7siPD00Du2ZX59JaWhAZAc4Bzhvv92Uamb43vsfn1v722Mx12Oyu+g+Z72Gmcxr6GtKYkjs3UdZGqK53gTcgpNzNA62rMXbvqTUq5Zk0F3N2kQg43GveiEjPAR2UnDgJQ+916TXGLLiCUZL18r8AQXUVHi3jvI76a6gRj8dwNwH02BHSy3tZfLujLXHYSl68Pnyms8VXQ+17d3j+YH53d3KiaaleVLs2JFfRJlAa7w9AAzbYpBg3LjZvWE9FaSegvG5Hs0ZURkJ/L9hhL2enQzsOI6nbGaLAxAvCQj6Ne6TWSi9mtHJsb5xp7pzqHnl3uDnA5h75r8WFg19+9ankifGH2qBN97ce76N4/vPHbcPh0CPEdY2U9+aLHNWUuorVdu5eVIrkvAVA4gHbsQ4G4PVqw+/nMnKo7APBiW64DDlST46xw4jxdKB0GoL0cFygGzze5I5DvEK362zpK+rWEOdzkdWCG7i31Y4+PsBzD3zt4W9GBG+gP2L8Xa9bSOcwZWcFs+B+fKbJ15ivXH6GGtt0fNiNppVPi3tdFmrSUzq2gTwjVUL4tht+ap3l7vfDs7AtdlMwxh7zpx7x24VhOdowh2xdK3al8lkRR4AFONQskzZRngDO3TSbvJaHIPutevdwDoIzTflAOYXYKZdqYnw4uCuiJaM8V60bcB4NHuu8v/F64XuPpfNPjWFadsmdlu9eSvT0nBMWmArlqCUcKKVyVEdzBFetWD8x/64WaB3siZAFSqq86F3Xi1p0Yg8hi4QhmiGTuC5w8FuInicSQxgEqcFGbyRXVi/EbflnGg3Vea59K8HMPfMj8c3dm62x50VDJZAxVI4LRMMP7f2Y7n4fP7zlNIav7y1b0u/EqkihZ3G7iBJFSAE55mVqnVyxO312sa56kZvZQkd2Jue1jlzz0l+NbuLOYRFJgMr+x6EJhmWQThgMHAUE0B5FaK+nE6m5WR6rbLFPEu7JOcHz9w3X446X1f8uKiTsqCT/mlzioa9IR0/t/bfnTY//zXY4LHkQOtuqlIxU7VKQivlhmJPKeQs28y2dTncYDl+T9bN8c2VkHXoAKccaOZNBgRlYpmgMJZLEaDQRmgah7Gt5g1kU3Li1P0yOaOEXPcNjPURpp2jyttq8OkA5j6Yl/Vx2TmjGz3x5jDa9Lav7rY4Gj2bKH5vwdwfbWAPguyQp7I6koXxTQEBxGxIoFDxYLMyQRYFOWN4xfDI4V6VxrL2EhNoT9J8WBRxg8hy5qHEsyfsofm0SWgNHRUoQbXJdpBT9b3aA6TWWHVROZrj41/6gpb1AcwvwPxn5Sst+oqcQjEaL+NApuokv/vzM2tffrM7j12YSPsUbG2c1bU2YL4Wiaq0TAV1MIs9KYnLVyZJRm7OAhxtjH+aDTKtZoQUBOif/CgrEsGQdznrB4kVOgW7EwyQzle7Ad4m2nYc3vhQA1iV5TmckinszJchlobGfHcAcx/MD/9h73p+3Mat8C5QFChy2f5YYLG9kZSc7GlBSrLTU0FRFCanQhrNeNFLQdFkjN5khYxu23GcGOltZjDG3LoI0gbtJSjaHvrX9VGe7SETn3cPNjAHAuLA8Kf33vfI9753Dbl9n2mihIlbYlr++q3j+XcH9n76jfc2nMzeDPsMczfy2h1AfGu7R5oY7jDJZZiLGMP/ZKPIZdOwdF6n87dF/carsuu14gS5p9OIPWN6Q04rnuSckhllPGiCIy1nQHyCXB4aILsUVEqsqVlNpiReWb2LrzNFvzqC+QGYP4XMUBuiidXW7gz+x3rzDqfy00OWuQQwg1gpAOr3YIYioRAzb8vVUhJPtKZR4KKCIKsYW0PKCEETpfM3+F26PvVCKyUXJMau/WbBOqbnk1OMqwLheHERdCeCvEXiiopIQFbGl9mSE7HsSWFcMl2w9oW2iwE88JMjmB8s/xmGsy2DAoX3fXFBihglPNoe2vvfIVxGewu5yN7ZjnebI/+5tVeDIN466fM0zNnjSdzRtK4ryqNqE/q7Zu8aIqTT3XmLeOHyVwXLkdpO5gq4K40StQ5SeSg1HBnTXoSjJMF8tHQESd8/k49F7LryQgtTruL890cwP1j+29+xUS45KaUzar79dn3Qg/0yFP1YQHS3Ty3Hyp9x/7BbXlkR38Q9IrEBC6vyRMdo3gSpJ4q3zRoMczu3ilgARHDe7vh0UedVy+KHckv1RY5kw0OfEdWQpWY+5RzH6uFyYSxVJr7pH2V5m/SPGEZSuqz/0xHMD8EMUAYJGCxCWTufrzFazL49sPfBf0azvPvs/CiPOIxedrhdrsrcXE645uGeBLJ/ZAivmwazmoYZOPW2LubWQP65solvsVfnz2pxugpl1w+bssYQbBGrwd2G6W2EuLpGRHQn18mA8lL3ZbZoy1xOUMdQ7LH57scG5g9+C/flEDpjIWT2xOswfyRBSKGv3h/Y+7N9R8I+cN5JIgYdWgv5ir08aYdViZGNVTgoZxxMizabcEjX1IDmfINTnRgpe/hzuczPuqqkzzc8SnIW1whMuQ7q+gol8FXQkL8r+82JvhU24Upry1fuvMuEui0YhOPowQ99gflju5z++Welc4npE2OAByEpvAbu+fovh/ae/N8ygdMGta5hpEJeg2nay6W2SidKCsKjOa0TIR+yJgVbBzCrPJTnVT3RVgoF9FmbxZlK4+RZrZgAW0upqiREzFAugsJIY+lnp/7h48LzZba6yTqkV9Pq5qI1J75LiXny/gjmh8tT47m5gZ/WC0M8F7IQaXFoMtMXt+PsL7uvyRvD5W63BG7rSlhcLoGmdAknBkhMhCmJCU43FJwsi7aUzjdbdn4j84kVlpAOPO15m5KMp12YZkIWiaqylopIgrslwGhx3Ivs2QnWYoj6E3KVPM/OijLqJ6EdDLOvj2DeW750AwCpytAx6x14RiaR+d2Bh3+1C61CbmS0ITcJ2UngwWCecucv7dSZPgwJDyWwRaUJQXjLWJB2nqXpfPN6O+WlNpkjUhpiFy87zM9TvmgEeGLIMylxTIbpRDL0guHmxNW+bAV3q8mkM1U/zW+mz5OKd7Tc8T9/cgTzw+VfbwbthtFR3vZEtIko0N0Pdf/hvwUYrfveMncQKYdw+eXcrdkN1770VoQWsGgDrhJipsQsbQiuMaWzt4Sz17EE7wnJaAxwSp2tZuRshlaNBoaEMItxzLFMExzjpK0YLkWxrC4TpOxLsSu1JE+tvp5GnUm4dUcw7y9/EkbT+r2uiDTYKMa1+PrAw/tJJuN0PshFBr8/04NXoQ8nB9cGuKpAnJeQqdahys7gtIEwGE4Cqi1u2G+k9SK0L3h+Gss262bxJKJ5rWqWYgLulQKrLigR6DQPisZULvHuFJmMqqWwQihkyuySnzDD1YMjmPfBDP0kQYgi6AbEpscmSukBN/uFC621YJKhpQQI7Mhnw8U0mGbgtGCUQkneJhWY2QZ4MbjLFI/lYtFFxOYNExxeGPDjRvLMqGnHXtjVGV+riqR5mHNac0qB3GJw1IgYjSd2MXBrTnNfkhzeMj6ZLCyarso+/+QI5r3lL/YiMPAJI2e01pAgiAME6F9BJybwn9HN+tu7+5MQPr0NUnrGSoWIQjUjuAozvWi4z0yDZMK8XkfbN9bkpbOtEMTEsp/2VdUXZ6rp6qygOcWSUU7LloHD5dRqEloDh6uTEuWD1U8xkfGUXJ8ZCuzpyfsjmPeWn9/ppu302PNjVCIUOwDmqwBlAN6OnnY8Xh9TzdAQP4QpClJyxGLOgPbgDDIUYDEXoTyLAKbbenaBSselNdxA0CQmcQy36oVYtxVVNQKDVGtFedluJEsz79LEgEleTSa0LV33DJPyLH66bExr0PK3RzDvL78Ep2mGYecVEMzS5BCvrDsAZmglCUqW40DbgGSom91Xz97YW7BrsE1B8qzlLN2kVVBHK1jNME7zdM1m2+0LRaRTpOx0zAFOcQ0ZiThNqnYdJmAQzOSsjvPEQLRtMvheuSP60dXjJFpN+/6KkpNTdzUtRDcR8R+OYN5f/tpCyNsF5+nMoIWxCkn+8cOVz4Ij3X9GLuv8XdVsUKXwtzdeOqsEFUlBab7d0IiS6GEThWboiIUOhb9nxujYiYlWRJcxVq6ZFjLJqjboqjFSENI3YSSfCQM9tba9IouT68eLVpw7fV3rVxG/Pl+Q7szIPx7B/Nihzl7t0A47Z6V0owzox8H8HNxxiKtmNMuxz+T7YiAfaJEve6uk1bpYM0hDGKYxn8+DAB4LCpU1mguBpJZelj1ObJwrjyZFhrKE52HeOC0QKouE04T/j72r+W0jt+LZotgWyCXpB7DYnpbDodLeyo+Rs0cOxYl62s5obAW9zVBkfB3RJOZYK3KM9qY1PM1xge7m0EuKfhy2/1xJqe466eTcPUiAhSFMGQZ+eu/9fnyP7wmChkZwnwelOchOTiaF8LV7dQEMuqEDwfKzIwEaWT7dZ7BM/3qwqPdWQQ7dOJj/PBim2UfOWKN3V9EVGK2LZweF8iImR0VS1ySoSwp5GZ8YiO/X9VYhrTzXXhpHApjKYKFOV6c0DUI0F7HxOpZpeCwBkb4zyrTupR8EpJN5IcwTk+3EtDXEuKT8/RHMkeWrfQIrWKcy/lYLw4XOxze/0Qc0YxOn/8xRuKsF6m20TBPYp9A0pyk9ucagLhtebZIySdKqqjcBUCBQE7SoMkrbiQTOVC/4Yn0FI5gpiI2BWbausq7CMfgGw7wtssCyKUUmkLMXiFizsM/XyAzqqyOYI8s3++rXIY4U8nmQDEKh9fjms2iW8XKXjl29/Ds1XYMJWtNLJcLHO5yf5kFUxvb56dcwZsAYIVtWv8xBIDcGKC2bidTEFslFm7mFSAHmCSSQyJzIVMrVBlmut7byz/WqhwuoY3XLi+lMF6XJbhOg/PcQzP9/Fu7hx4cW3bHhrwbSIi7kenxzzF3HlzwQ2ncr9PrX/tZpp7Qi8doQo0/iHIs0rXG8BcTi1L3tQjYkXhsBWipUiFlTgKZDkncJqCCAGBIM80WTQ58jAI3IafG8s+d2IdubAjXq7KIoEoOdJpA//J4kML9PyekHD354KEnvByWk80EzSPEBMI3cTzLZ/+j3wRziiDhtAx/WeRCMsVXesqScxeGosWqWBUAR1JbBEHIh0nrC28ZgaDPcdLgpcYIpgQmUDIEEe88k9blCc9tPb7G+sHNoJA2wroo0eGncvj2CObL8256NDvuOiMP+dFWsRjd/4qKHDVDK4Ga9Me+CGY9onbBS5siK2ZbQul5Gc1ymG5yn0edWNRS8UCyR3gHhEHBtwUFHmda1ognHAMQTQP0Eg0TrFvMr0SxMZ14ipnZ2LueqNgyusotCevLiCObY8pN+n16O4AwxHCqBxi3zp9bsLVPGLt7m/aAZ754YbUPQnREu0mvMglGWrLquq5LF7DQra6EFC3wWyt4SY4DoihR2MBUTFviroDziCczq5NJYbHINT/PMrNUZYrkfkD/16XzFbdZNlFk/O4I5tnx7vjfNWM4TLC/42Q/FzJ9ZtY+YQkU/63z/HpiDc9JqIe0sdhjdXtfLlCZswwitAqxpRa6DE1UJEsHHBglkZO7MqtKggRMiUpwAKjicUWBsLXVSzH65K0kB1z4rKmE86Klo6Rp66qY7tPv8CObocv76oP69V8ZZpAW6GN38I233VDY2bNL/y4AiIQ6/lXkALFCf2JI9XSQM1wSWNYlT4y7zGnBIOKfOCCdos55bPpkhUMxQuwA44Ck4kEC7brlwn1NzcWVRfo5NrUw/K3j3Jd1lJj+nTqgvjmCO1jVP79pt+eBno9F9IGa+CoFSq2CYSuk9nP07aP5mGp2wkAoKkdSY1cttWm7rZMNAtSEJZsuFbhhFPBYTaM2NgLaYFaKZpkWLRCkoSGA+mVEOh+CKse8Wu1e7AsxPTSL683bSXlhqoezmrW/oFw+OYI4s//X8kJk2cdy7kkFb8O6vY5un0b+6KCUP0/l8f/8y2E019RrpRsoWA5EwsF1uGdjUpCSgjkV39R9qLJsqDswoJJ93QifKtItWFqsJRzLRUKVaQn1CzKpGAzO69cEh5+dXiUTetDD8baIQ0NOdbia/O4I5aplv9i18zNC/1tIEcSKE+2hk8y+CWRbBJlXgPwHySIDum+YTchZiphZYmhZAkNdsG4JkhU82mJxAQmakVkuA2tgAL2zJzCprGt1RW3YKQYVmsRNjkwHZla/5SYm9Re28merkXCST8H+tw1cpS8QpQPwms8Ufv7thcQTzHpgfD87sO8A4iXofz17VGJifahP0fuw6IYQIwdEP9y3zV99uz3ywaqEyZQkF9NlmSbY5K0+2uFqiwG/YZd/VVbxFy4HxeTEYYdGu8ks1gaIrFVVY8hA0i94ab9JzxWHsEVWGKBzoawCTZwAX0xyu3aIRfzla5ujyB/2gY/zz2qEh8lU1Wiz+cysdjFxWwXgyYCKbHe5M80+PH/34LOhQB2Qc9F1T0m6XVfVkWbEaV9sgP4LOXJi2BlIFpyvNDZa60fQGFa1AM2G3mkFSzMoZkabBmseyrlN/6goqYApc4dYL+xLQyaQF3TnqwMMjmKOW+Y/+7kCvHxKjihAPx8D8idaFUhKKWM1xSGl+52U/e/zo26vgoV2cWAolJwzU25OvT5Yx+UW2nOVkmSXUtzVGOgfxHlAVfDV3UxUv1EKNlcJB1WSOy0ToNuB6Kab+VQexLme5n/ibypUcTVEH1bzz4j6Yb49g/nd5aNPkeRFnJXgdZz/9dmTz36NvDWAqweW+wO7+/OmvHj96+40LmkXKQoBAdJKyvq63se1XOWOXvErIcqIY8nlNgnQByPoGCqv9afd0dhrPZ4HJNZkoqPMcC65U/ywzw9NW4fnlrA1gemY2jbyCt1BkOwMeHC1zdHl3ajAIIeNwr+BCfz2y+ZsQKmWUoUKJIP4PlnmXz/wo3tu9jdIEhKAKGNXsur6u6i3b4vRkAWiCiXENybxiFWglCV+GtrK0p27iSotNVwIruBAwMOEihw0rvvyzOi9ah6f/Zu9qfts4rnibFkEBXxIEAYz40s7MDu3curO7VJNLMDuctXrkcqltfZsdzZg+FcvVjJmjaMZse5MNEjq2KIL0JrTNxfnn+mYpy7Yc3n2gIAl60JME6af3ex/7PtJIWwjQTot0NJhyG29oNxhdHQKgnxXvDO1u80s5cLENfTzmdz+jPNREEYcgDdV8VzV4s6diG5T/tYEskwukRKGYkF8t18t0CZaZHmU5ZVGGCz+H7MTkY0wQbaVvitI2hR20NurAlnUMBGwjRJXBlvFFrB7IxuRDngIROH82jNSUi+NTK7bZ06sP0DI/iIdy/+5ptutzR2FdJ/03PzMFFmJYYlsiQu9H/0BzsVhcM+2LK1D+aAOBcE7B/mhojx2tq2q9rOsJqylOWDp7WUmfMxwbXMUE4lOIZ9PsxdSOu0w3RJtOxo2QFk+jxGX+8WyOikGUnA3IQ6q7zsyfPxbjhtBuyD15/CE8wPwAH05/+unHfbdlaGP2znhHrX3yPph3XbjiJIBlAU4aFN8KgP4SwPwxgAlWCxEti4XO63VZj+s6LksSJTGji6a0zogoMZwk0hSdtB4vYo8td6RLZF6o2FeFSezZTNiL402yOYn0nKKHWQtIu2dPyVghYU/mM/7wAOYe8bMwpRfG87wqQmuWMY/fB/O/wKHgNKUOYArTN3Vt/TXR/iMofwEErXXIQg1iRPP1al2dr6qoKkWKo6mxl21ptd1q4xzDhLiwLJo6OzrpPC4UVdJNbBgrtBvsxIIvku3zUaMIapMu7CfN55Nxw5sZuXiQHyxzn/iFvWmx8w4YtJOn74F559e6BzOQLBc8FPRCOW+H5cW9oPyJNQ74lQOQiTIirldH9Xi1yqtSpng0u9TFpUISEs0IDFwjXfhculExaJc2pJbaCWqFg+xTbrVClh8T/91pjuLSgicvcq1EWTZ6XjSb4dn9A5h7xHu7815utt0aV3hwne37YIZgNlAsmByXfdEAaHa76+gClgXlewXYj6Y2P3cMiXx59ENdjVfLUcpESlBY32+3jjeJbEowbqMZEHLoxL2MYrp4+KyDUNggLBArupcEMtbjriBd3NBqSKyUSgk6Zoq0tPXk5dEBzH3i88XuUklnZD+xZ9T7YGbBIgkJI80921prd9tG4Ose7ZSHxoTBS/CsPEwm3K/X6+VqlR7FPGX9zZtQarpUctGMVT6WHIIlRLUetE7YbQxQ8kTkYPlWdwn8X9gNzS1uT/IhtRJMPcviiMSu0DPtvzqAuU/8381lC/hzBzB3jbNvK1/1gQ+88VA1CJHQrtIevvLlTzvl54BAIYySOXEmj/O0Sll1nqZEVPS6L3PlaB6KAAAgAElEQVThLeSyC8WJRKThxDIB5J4pCKKZKE5LMHs9gLg6czY2LmupVhmaIm/nVEwTIRLtM/9gbv/4+le4cwDzlnh3sdsB4/wm1ICckX+/rfwqBD7Ar1zBu/6xyY5mw8u3Vzvlj7Unwb6KjhWGs6he1fV6UqWxqF4fWADjdI5LL/KEE57kxem50PYUE2Hn4GiTnAtzrJUbNrbREONmPCLn5Kzw3cRMEKeRkMjTTfHkYJn7xE+K62Vbvg1n2kxXfH1b+UcdijOE5IIjIoqwAAbyTB82VFy+Rv4/nSdSO06NSpDArK7WdV1WJdDsTeHPhx1CkIyAdySEUe7BbmkrMnCSpskMVlzLQa4fQGjbdcn8BJ8OGJ9D8FyaMecJJKLzmXKDbw9g7hUH14tjrd/KcNvUfnP1rvKdjwBLcJckJwKH5yKynx0KQ/CLi59eTwc6T7iwCj6vU4zZqlofrcp0ifj5mxa+hZeLNoO0siEExyN6Ac5TBatDIgkOM0/UpJJSEEhzSj2JmuSMaSttVJS5wC0R3XG7SZ4caHav+P2bXaP9yXD/5DaY3wvAEnISHjyn6Hstw36KsKLipsJwV1sCiYWSGgkTlWVd1QAmW4r8+TvN0nabFBUROeVgvnIUo/wkCmu8SoVjhBOBUsrxOMcZK6oRxQ5JUwxOBzwnUQcW/KDz/MuDZe4Vf2V3Dq2fgQ5uc34bzCl4Sg6vHAHLQiirnQyzgOBot49uRj2dR0C/POweIDytq2pVr+OyFKO/vt33BTHWzALeIlFCxqJLUsk0QwjFvEQ4pghHcYTGIz5F4j6aRseUaCnarOVx2lG9kBdufHoAc6/4Ss5227k3YYxWW9PeumZ4hxpIHSEz4eGOjDG0k0Vvxgt/cTMyFnoRJAUKFg5SmHAIFWyThWren95ZNwxmbRanMtR6ByNhsWKaqDjGmK8wY7QcjZJ0HOdF8iV5OuGjEwZ+VHTPWhLDB2amNz6KDjS7V7yiZrc9dhGqQLaT7tah9SsDYKJAsYFojST9IFg/Bd/Hsr3yPQBT004bYoXO49F6dbSqcVXKqAjFojeNtqrwbiuMpuFkCW2yJosyhTBGCFdMLuf3MzyJ0RA9/s6MFXqWazNEFiIgQNUUvl0Um/pgmXvFO/8U1yFQb268cI/eVX5lIMEMYIYLTxD9gPHuJm4Xl1/ffKt7wL5W6rCiC+i4iqt1+UON12PBvLi8XoLZG+hGzDoL7g9I1lCdMfjfmIQAizEWYc3E6YSf42GsdJyNxgnjQzkdDZoCw0+Wxm5nyj79EMH8UB7KfX69bzSEND4cov79u8qfm2A2KPhNjkLEamS/PgYyjV++ad8ILV/GUk2d4jidpOvl39ZRABNVg35h9Oti7tb4rVOyQGGzgcoTYZIYxYwB1cYqHnd4Osn/oJ9O4lwyzMeZ4c1U0VGYF3QQbndJe3XoNNgr3ju+GWjva0D+t+8qf+Y4BjBJaAVAoU5uTYhnwY5fvPWtDDhTbiEIci1i1Thdr4/qaD3R1Z9/8Zvjy5tDU7srGtob2fFM4A4olYa74YiFGYVcPlNmOrKDaLMcNf9n72qe2zaueGw3bqa62E4847EuLQBCVHLxAASr9JQBVwtLvcQiIcH2DVzuDn0koUXYUy0KCmrfNK5Q3uI4dlT7QjdpxyP+c31vKYkA3Yr6AyDNaObNrpYY/vA+933sd1xtXyMRa7lmn9aw/AFUrlumjVxEvpkamgLbrmXgaG4WN/8aGQ3kTEZdJWYFU2ACJk9u5jmT07bJdJOHtu2nFUwD0gFM58qN99dGZ5L27K2JJZjEwJh1W7ethoZQAph136utEx5urT7Z+K5+tNfbNhIXvE6HrjPTjISq3g6NEswLyNtKXw7A0sRJtZx3ipuvM0MHa9MgOLIN/D6MAAnVdPZxnjMFN3umRwR3bd1PAc8ktdMt/iWsjvcGMzE7rTOK8YMibrQNC7leqWPNdBqezjTaOTjaGHkjK2vxas3Teae2LgwTO7rBh2tuCeYF5LKn2sDIQYZ8x0X7fWHzAYpXXTNDF9HEZGeiDKDs6F2OM2lMmaxPc7r0Ztpspskj0JnhY1hd+t2wizW9OTSx4Ux8RHlUV+EleFMaLng/nR2dsv3R2exjQ+7WaSdkw8YKoREDlQmMWZnTmeMSzDz5/TTYlhFnI4slD68UVncUmIAkNoIFK4gSxgWaQP3J7KilOoAZm6JCBNOBLffsR8mantbcB7g6+eTTLoraGZpSNQQHF0fjcKLBmCAhsYmglr8626XFh9tkl+wE2nZIe5xITjv1ag69ccmZ8+S/plwT0RhLFDh7WVhdIcwCIWiAy6HjhHATvnblaW7mSuuWdgSPwDtZp+iaOP6w4qS+k5rh0+lRk5PtgXphTkuNUgdtXPBxpAZaGsCEV4Qw3RHbcXemXdvdaKstzZX7tWbbjDwWcd6rf1lgxaUSzCJ5VwUNJHyLIPt4jz0tCGGqQj8YmNUQSRWfZShn7+XBPMAeXT2v5xrgY/hpWm0GiX9cX79yetRk+TPzPDuz4ac/nDQNDPHGEcMGpJxiB/fIG3XzpYJHGy+qzGuY7f1quE1BjvNQuJula3IRqXJHkGckWKmcFcG8wVVQ1kALhaBeczHYPgATJl/AA2CCEOyLKCa65QdBqr+q+M6x0Xmf84E+M7FMRVaevX37Cb4I46HAW3F3hcqYiCrfz6bj5nO6NZMr3uGW3OuYJjImod1OtQTzQvJn5ALgEj7AAgX2OL96l5NQU6Fw7AqLzX1dTAPKsv6kCCb856GHk4oN3feftRI9ATFb/ag6cLw0mUzGp4Dc3RuASyQ1LmncX9WnKQ+5jgnZKF4hcUVUWIt0ZYTtGttrc2AulWAWyC/UhaaStRFwz1f51TuMNvAGDK/BcLYBtlHnYLpkBXGHYIKvYbpUurYDYna4Bgx6vHLvo89dnhSKBVvK8cRMoPObOBw4dg5nZPaEbHXoFumCYm16If1TyZkXkndG094GYGGCjcG/ya9+zgytoTLnQh3j4a4KHEiR3ZsHE2uriZSWHqRpkNxvVteOva8WPMby67lxnDKeZuVOsX2xemQd0a67u6MxHHWuiYY5pzPHJZhFcrmrGgHzeCQF5Xwzv3oLwNSxt53dcG0ds7o0VdWHlysFMHkk4xAUpwbmTeoH+rASvBYPFj3Gh51iqwvpSYGaderH/GNvRES9G0YHfSoZq3PZMD4ygMYlmAXyazUYHn0/7nH5JL/6K4CpWWABoW+C2SNunWEWEF575sB8A2ZpLNpUkoYT+M/8tJVo6ZAuBPPGj3PNvhilqte0MoOcrS4qzT6pR6YkFPtbuF+WYvZi8vpgJFQYHBiDsE5+9SdwLW2E0zIw3q7VNAMzZ7Mn4yKYggFX9kzmaraTBH6yt9ZaGxpPFz3G8knBGclUu/jTnrajF8d/ZLFhdENGGU4rYsT29M2yCuxCcumqutEYgBXEY+YC052vLh0wUJfYQRS0pa4beo3gDbUc/aF41E9CUkFkjbk1xzkO/DSp7t1/ZTxf/Bjfn7ufqLklVZXZ2JF4MPr7PijKsEUwUaURm4QZNd7cLC+nLyY/KChxtil68KAOZ2C2cNAaYgl/CA4gcTFzS8ZPi0f9BsEMhcFCq9JUiZbOsPHaePf/P/cs5eRWvnebpIfA+PG01H7krGYxz+yq5nHORA0LColdZrQvIMd45Zh5ai4G4/J5btUIQXDaAKZuaK4FULoMdGb84n3xqKsxuJg9rwJs7AyrPgjafb/2iLxb/BjLIi9m16mNXcBUG7DDdAd74bKGb2GfW69HtNhoPyrBvJhcejgaCHTfuxJDrL8fn6+eUKIujw34tVRsFitvididO+qq4FJGK22qObbvJH7wulVp3rcuAebNvxXk7IpUEUMsTuo4Sfr27VCESVOTlHnSoLzhljlAi8B8k4F3IgQW3gJU3xTBxKQObDtp2WaIY6EpZd2/zB31C94cSxNM34oC00+cdd+1LwPmf0Y5MDcYgOlywsHGWnurNn8q9aaFlhk3pNG2SzAXgfkLWLNqiEIcwhf5ZAbmB6xNQDGLOcoazuDTCPfY4M/zYOJYN8HAy7T9oJkE6bPATreMy4B5O9/t62EPDC0Lr9ni3R8m080/hs0mWLi7Nc5qul0pwVxAnkgKWpMPRhGXLqnOwPw38IkFCFoWXpkY2LSSgis4eDB31C3V9js0dH1rzdla88EA2gteX0rM3h3IwVnKe7bTR3PLNcCC/XZ8unm55vh1Gcst4XpOCeZCcowTTQX2jY1J6OozMK8RqlwTtGfBlNVsHTlwJXs5d9TnUkou+kZFa1abSdX30+ar6kF0GTBvrp7fWovR9hHVLcs1Ce9Mzje/6fgtUKIac3mDNK+UYF5MLtXNab55xsCcdWdZtdeQM1Fngpg1bJS4YP+IDWXM5o+6LbHrd6/WsJxK4lcTcDQTfUteCsyv45kJpGVbBJO7NAKMebb5jtQtwUVo1/u0BHMxmG8wzC5GkYiZwdi7XIo01VUepKbZhmJQ12R08N38Ubd5xEHRAehV2/edoZ8OnVbKnl/mMR6KWW6QG69bLmapNPKJ9cJ1qPQysud6WlCCuQjMq5m69wfvBFyM8LyMY2kPEwwATAOjBljiYxCXkcG9+aPuYNfv0HSAMYdgAflpkDj7afjXyzzGz9hX/PQGLIz7to7mVjVfv/SQr2tCxoOKxyolmAvJEwxsk4GkmBbLnp+vtgBMC4eaYlo7iFnL0tEJfPoRmALb8ZtrlqMPnWAYBEHiN4NLgpnFZ2CO2rzfbFhNS7uXB/OfcUXvok72wnXnZQnmAnLSxStNQdQwmsa3Z6vjGmE6mrAAJdi0mA2kURIfvv8fnCkIq92HTU2sgfcBy6TSeTa+xGNcV8W7059DLbTWzcDS3+U3//a/7J3Bb9vIFYfjRbotoEvSTQojuRQzQ8abXooZjiOkt+GISnPKckyHdW7UaNhcbYWsbt5omajOrSgs6BbvZpMgvijJBjD813UepU1rm1qxtz0wMAQMOKQIfXkz82Z+772Jj3MoNtZz2ryxzJXNv2VlmdPNfKoD+cf3i6unhEiAWfqZtHQzESH5Py486gZsBEra3+I04kXMCoBJO+06r/E6G05+TpIw7THGQ+uAnMmT8WE6IFmeJGmfbsSNZa5svsnn2pE9SCn7GeZvpBDw63oAE5XBWkzcyv+0BKZMvnNU2y5/eAyJLbfijUu1LHP4OePFdOIXESainDI/d16fHkqa7m4PkHKKtSYKbNW54uV5mooEB7tpcntxtfWDJAIzDlsG1sWkDNuPpJu9uPCoE8jgLowZ+diBqnw8HqudZy93arxG63IG9VUni+qqE/sdSj060/lGPp30uhDNUkRRk9Z7ZfPTdHqYG2EmWSZF/2dFBqx/fMWBJQSEWJgIJd3d4wuPOgWYWgZc2OVsyO1IG49uvz4+qPMaH+ZB+KDEnoDQvc8LdnSm8xW41E13/a12A7NG8/QxeCaQSOuwK58srp6AApqpcgFUqg3sutaTw9uzCpgShtmgIyNchCwq4p1R+9nBpTqv8TFf/BuWypVhn2G+drbzX+1Vme9RtVGo40bQtao5K7PoTUQKMjtncfWjlsSHKsOwmvUBJqiB8kdVMKG6lDR9F0uFFeigw/jVu1ad1/iUlUKRYQZA7ZD7dztLn+v80M4A/zb5FsfFj41lrmy2ng8n04F+DCxdNpcBtL6EmC7MFPIhiYT9xIiSzUXF+LMw7W0SVAhbvodFFMXjQrVHNWGWAfiQHyMrlZYdrO6e6/x8LjbDHToqjhsR9EqYr4bTLLB/JjMEHS82+QQhsJqFMdauS3BoYaJbT25efNQskFArg5iwRzs0jtV4zPkPB2t1XuOktEzIY5tl6SAwHC/WP//t/AZMVpt+JxzFzTC7uvlhAgeaQZppaeQiwc8ziQAmhag+BKtM65mgW/erHuXaOTORxHWEcsI4Kooxa792jmrBhAREZqAhNCIdmMxO0UfnOv90aC1zV/eQKuJmmF3dXM9LGXTuB8Fg89HiLMVIy5ARiUEEhLGiDOHuNxWPmt3RADMhHS8SozJAgcb/3KtnmSnsCWfS5FCbIR0wytbOdf59mddPEi8axy8bmCubs8fWN5gYIwK9SG156RIIgBDjhIDK0nqZJczsqOJRrYfG7Eoqaf+ps9VmdgFUjNjTF7Ve48TkEKppglTCybfGrH2+8/oEsihuEhbH8X4zzK5sth5CHuGBHfASQ+bOxwxyUsyPpu3yh3JGFSNk730VzGepzlwU2LWsP+qFkTOOInpwtSZMk6d2sg6yABOjfcp2zne+kqeTPPUc5ERRY5k1YL4BDbKdNxPr/N+fwwTNLBz8k9B+YM6YwmjzftWjWq8tC0gk292gyhQcxUU7/Lbea5ym1jQ1BNNSSDfkM/bgQueuNd006VFcNDDrwPwwSCF0SJCBSO6WME8HcADGLMxyyowYDREKHlXDzGROE+uc9EPHbSMWF7E6qgszywIIhDcUjkuxwscXOt8x01w/gbQ054bZVgOzqvkpH04PIcC95yXzghgnA1CzY9DL2eGWc6YYEvpoCUyTYkkF0iOseltO8TaO68J8nBk9cInQDLRcHdZu/c/O7bzzG/teelcqFkX7jWWubs7K/dFMk1Sze7P5BpAQwo6vBMGxNONUUYJ6a5UwL+c67UMWaBKJiIx638fj2jAh51dGhNCOHc2RwO2LnX8CibaUjMfx2ZrTzQKo+vTi6+F0mAXWPe/6Tgnzg4Z9PAuT2j/KHAoS6E4lzEtfZDpNPCGR28ax1/ZGTjH+P+bM1AhBenaEBVfo9sWQy+u5fTHmYV7EO7/CAuK/ukO5q89hYzQ3Ark6Ka9d0xBdYs2SYo9Sjqn9Ncnd6kd9BbXElCDIe0K5crY7Tjzen9X63itpmkEKE9mjHNn/NPQvFzvboThNewpby9xvDqdrNH8LCj0TuLmWnfLaH6SFad0Sz/7EdpSFIxMq7lYrQa6n1ul3kOsg/VQVdEsWfHxQD+YNSKSmXT8QHCLtGfv2YufZ14fdTDPWLuKDBmaN5rVJDiXeMmkSUV77UkJeO4Y8jDzGHa4o8vwH1TDXjezaSZP0kMs5H3E34kVNmFcCY6TwnE3scIhowRXCkNbzgZv3mGpH4wZmneZ6aZkmFYHW5bU38208Si1Th2MOaUQ7SwR36yZI893Q2rJ3j+PIofeKtzs1LTMwmUYEuZhyjyHsVAhDWq+mJE8oRGU3MGv9qEMovTgxvtejpQjoGaQLxszainVMHBB2YeIsEanfMNJkGSfWkv0IMV/JYlwbJlRYRdRl1pO13klV6bbWF8NemgqKo/jgfQOzxnDXHUIZTRno3bCEuQ2WCZJkhsgCpgTZ3JJhVpquT+xqFBVU+Xibb9SFaUdZv4uxhekRxsLKYhcfh4fGYI6i+N1aA3N18+Yd62Y+Hg5EmMkSplsqf+AMk3oOLE48JADQMpiBuxcKn7nWg7FeRid6UA/m+gDCaztU2ll5iyH256rOn3Ld1dhhTnFw1MCsAXM7h/x5CQ0yXcKEkplgjrAG4qCyDJH/YLZsmA0MIQOFUOx1PNShDvtxv+ZcncgkCHoRciIeKkq/qep8kmd3BkJEePzuuIFZo7k9meSyRwLtljBvBhpUs7TUczlwZEIJfrHk3isBlBA3HGEeOVuUynZUvKwJ02gtpNS+4oxyWMxWwczSIBEsVvG7l7MG5urmd5B0bZIJGaD3pTOvpc/mIWDYAZUBRfHxknvtklRam+55DlZIISqjIjquDdP0KOtamFGIHbFWbZl5IjB1RvHBy8YyazS/h6Rrubbuf7kDdCOT5QoIYFKAab3AjWX32mFWGkEGYYdFmw6xy98orgnzutSJocy1tyjWYf77qs6nafqvADM8tpbZwKwFEwqCZSiQCVjmV9rC5CGcS2PkhB4EEN2dLYdZCrocpBwGlb1Y1G7VhCnsnNlhAekXzMfq9tUlMLNNX9G4aCyzVvN3Jcs0TzZLmNdMIKhDS2kechQFj3P/lyxTa9Tthx0eujFkkIlrfu9HSZJAK0ml8n1ankxXwczyrT2lNt42MGs118sab/9h72x+5LatAA7XrlNkLnYXBgz7RlJj16eUFMeT7SWgKK7TkyMubXly09JS0qOzlbDoZb1b1YPJNfVgbhvbsafjyzpOUMP+58qn9aEtVhoe96DLLB5AQcD+9L5IvvfyDCkwdZcvKhlB2RemFDEeQjgbvG6HSaylmOxyTLW6gxgb+8L8jURYDCOhNYRZ7KtTFx8XeSEs1/FytupheojXPt+DnXZVKAEwn1gJzUlPyjODph3QuPXZSwWxkmbJ1p2EIxGFiKa+MF8MJSLIBc7chbOaPj518WCr3PqOBFO6mp5BzTyDh3LHD2AkmOMpKezzjKTAyKBmrAnAdBb3buuz7wukFFaYxM++ISHdxjqdeZ6jJjBmIxhhrrX7dKDdzGmLb5fFD8MgPZikqzf9TQMP8dUcdg2EUpmDOVBSEJdnnOSZMWIY4cftMLfcYzhEia3FtkQo8oZ5HOZZKBjBqTGaRroF5n3nzofZBE7WzvUw14uDi1ALP5eFBZjHAJOHAjXlmVBywv6v0u5/YA6lzCMHZTgh3OIoYunEE+aNUmJJFUp5mmChW0aVwNE5ruKVnq56mD7iz/N5NS+RkGIAtUBSCAMZI9QLMRfS4PGbDphOM3coYSROHkrunK2vZrrPgMRMqDDghgZYtyx+mefFd0pM6h6mn/i2gSmVjQbN3TwXzQqosGXQPoYlbLPD3w4zojJNAsYSaIRJ+XjfE6ayCDsLkMQHBuGgPj598S+53SqH0Xiarl73MD3Ed9XeYl7mlcVOuGqtZM7KJgF0gobEJPyi41mSSVkaOL82IyFowrgnzHe5xAwPM0M0DwITtMD8fVmqiu7y6XTWw/QR3+8tqtwpZAanlm8fScGoCA5hUxauc1H2uP3Z9wTG9zGKWTgOI+idyD195vlcRoyPYp1gFEV83ALzCow3f6j4eDkb9DA9xOM9GKOwKFHshA1rXSxLcMOyMbYf45/TYSJLbMmda3WaTBIUBZ4+c3AeiiDYKAixJVjgSQvMq1D/sHM7Tpezox6mD8wvKyg4KW0MmqkEBpep+UlygjphHiOFZOXscWCo2eY0M7WfmR08E1JiTAISUx7G+G4LzGu5rXZync2mqx6mL8z5fJ6LoOno4mCiQBsG9yyZy01MVxhJhkIWDxPGuE7IDsm9o9ntZv6fxBzpgMZ8swXmpdw6r7m5HcyWR296mOvFwefNCAMhbgJMC52cuDbNJQPtftOu3SMUWrT1KMXUpaVRNiJB7QfzOBRw0GZV/JNBguE2mNehgLP4608o/XTWw/SBeb+ZWLoLPSUHL2FgODPc1Iwa6GlgbnU9O6JSqd2xptoljGGibyZ+ZvY9UdAHPkNDRrmkfL9t8Y0i371Rzmoz+Zho9jDXwqwWGaUNzKYrl2bcaAq1mWx/0gkTEyRzF/sajVlC8Z0DP5jvYDKDoIJpaQwW7Kht8f1cWlTcXE3rj+FsD7MbZjN+2hL6ZwfzH7LplYe5s7NQmqBPqYH9LzN7LxNCqshZZcO3Kcb40A/mbwk0QRXMfQSBc8z6btviV7mVaBiNl8seph9MF80+RSL8i4M5+tj4kBsDyYnDut+1r3vPitJaYVBQc12nIfIzs4PnSBLMc7DnhoVxB0zrwuvRQ5quPoazZ+pfd+bOM5sGk4uncoeCd8zRiWqC02QUwtTO28cHViihJKeSY1PjkOuJ13sPkEtqXDBrUl6HXNCvWxYPXuZbQgyzpYExx/3h9Hrx57KaW4vQLbiaTARGWDt3qTVjh5KlnTCf5dnQOpiHN4RgVJqg9oJ5PRREUpjQwFOtcdgBsypc3Dvan5pZD9NH3IC5shbDjvqVR5D/BRobzTUjmoU333TD3JVyJHFKXHJqKOf1zOe9l5xWUkwkNHbX44Tq79thlhaJ4SRdLXuYPuKVEmaRCtDMKyWMjGIMGWO0C095+E3ns8+IxSNV2ZuU0aCmgTFeMK/KXMLJNJ+6CIgfhmy/FWZZlhZv3TGr5ayH6SFeqtx/TBLwmVectRVOJ7GDCREQNt0ly88TGYVCS/cIYglDh+nM56rlWyGRZQqjMXPv2U74Zx0wXbQcxqvZqofpJRZllbsc/jO4zQr92WGvwFlMiIPSQbdmUijNRTIwTNAEh2zqdaHrPJYufVRYB4kxKTX6bjvMysWzSOzv/+7ktmUPc434ANrY7VIHcyOHm5YUqj+cZrpUc3zUDZOpPCfWJf8uyaBYjw+5j2Y+26rywll2l5xqM+WUtsE89+SHrVJZrCZ12vtML/FilTuYoJkbZd5MW8QNzNT9fd357AuslaIxYzoJagk79F6a+fc8d2GNUjs6SZzfpKjVzD55OrR5hofxynnj4x7mevHXqqoWu/ZP0GpEwp1ZuJpuTILrwHzfDVO4FJNBBaALmgRluB57GMMPt3MrowBus2s9rjmLNttg3qsiZYusiPlkut9rpocInZ0qaf94+fKFiCjLEHJaqbVJ5OZ0jWY6CwtF7MikSaRxWtdjj8Kh99CbgmDEQpjsaBDjrT7zRrFDd0lErEmPVj1MD3EArdofJT9evvyJVRZKEwzs5/Fp+MWyO5p9mQu4/46AfSIiPYX+k2vf+2uWq0whjDjmCTca00nL4g9f7u0ySS1RfHX0aQ/TB+a/qsXT18dO/PfccuhowLkLgVxAOzaTbpjWYhf88iSlwQGEQWl6tNazDc7LjEAf1ExETAe1y2hvtWnmH4q5dUmv0/7xstdML5gXF4uvP4C4EWEERfCcQ5mtDoze7NwBelHaCCWMEUQCZmpjxma9ZxscQGkCQgFm0pjYuG8gaoP5oGlSFB9uPk9Pdg16mOvEq4t/Xm/EK0RKAnkmM9DMQHHavTd7oSiVy0tD9wN33wppql4AAA6ISURBVLmO6foGFYOkabUvBYpdmhoxZ9SbArTTYN63Bcwkyput9qMepod47tu/HTfihoVbcwhOpTnhmI1Z2tkZ4sJwvrcoofUePmwuDHG9vnXM4IXLf2BcHCURpjFneih+bIH5yuZiKItFlVE8O2Mwz+J5JoiffHUi/gIKQ12mAVbWuc50aY66zjNfSlUWuYVTbBTBF1DTzbXvvTYUQxdmaV4fEhE+/A97V/Mbt43Fk7ReBJ6Lu4suFsmlIKlpmiMpOtP2RtFK0FNWNBNijmOFg6C3rFeCb0UcNcLkGmQwN7f5gKBcxov1IrD/uX1PvmyRkWZyywKygSAPkExBP73fe498H+AO709etFz813mWYr+MmAhevu8Ppz9BHLxLFY9EkzaL5QlSHrtuMBXRIpHGWYhNE/gEbOlO1y10XYMDhImcXBJNUvCdjUJyXnXxn7F7xmHgwqAsxpig14O5qXj1GeGJZepSL7W0wnaD+SbVjClAk6hEhQEEKMF4LZhfTADDpiUNV0lzezIZtYHpD6fT/FVqiatcr5mfIl7sKsJij2PdGtUEP3MNzaZaEyaM0cpMJMMwY3R1zUI3n01Y6DHVEvCUQxWE4D3darn4L9guUQzzA/jDTVJ7D+am4od5ns+zSTMyU2ANGMaNnZqZpRgxchYAyT4qeDh6O/ttzUI3hj5VQORS2IRRFaYQCRnxvgXMV6lOSUAUs6Nys8FUPZiXeVb/mWcQNOCbFlRTLY2U5aATzDyPvc8PZSFo8sQVhSxP1g2pOcO5VAIdZmtkqCGuNYy0gfm1nyg6jMAiB6U7GfRgbg7muzhopiYEuEMnGMTzQrzvpFmf5/n0kNAwKJjeM9LVgzVkiCyLI8bAZZbSGJb56QiXadHMbAIeFqXFrcK5utfMzcXlECfZxkiCHDtUaFvOik6ahTAQhwXhhAMu+YEwqjypuxfaYQq/FyMM+rNYm3Q327PJL23eLJkw+NNO2HGFBbc9mJsOusXJeXkGUSa+aEqG1o2rzrzZ56BXoJsTURDFaVSUdx7VdXcA8bVOsTefbM4xBUuVlDyluD+/aqF/p1SZXYkDFKyre5rdXDzz+TxPCWv22gkJaaHsGs2c51nucSwROaaUUPf9z+fXu/XnjWLwy2kzaJ4QoFwuRBy1aOafsjQ1IXXwU5U9mJ8g/gsCDabiiKd45MxFVN5J9zodoHdZSglEmURYKwnZK+7+tP1V58zpG0PFwOlpaiA40Qrn8wEVTF+0ZbT73HFyq7B2VpU9zW4s3vwyzdTuNOVNiSa8bWDAo9utBhbB/NV7UC7mM2zNRtRBfRwl5Yuuhc40fDCYZiTBuyKgpD6F1UTSAuZDTeN7BNwrU15WKPRgbgjm8/wJmx4qgrPAgAfFTw8eHXcO4br6UDdTwAEParCDjHLS2k6f8xkEJpxTPMeUAkkW86FZHK32Zm9+S+jwEefYoaKc1SenPZibgvkgnuagOERixzwBoUaizbjt4gbMOx4nT1EjODo1hKiRFRRi+9aFdnbRXHKcl+uababGn6Vi+PfVPQ2mKtg/SLgtq5krZz2Ym4vh1PuYKmxMCoYsSOS4LEadffd8nmE/Q4NnoMQyypwtedAB5t/AxgaUJEFiJMSaqtnPV5SwH1c+1bVpGoBFVra8Pivq+srVz+3VfYbnmZc/yxiAAc2UuCsrhnsQ2p13p43cSGPVnH4UVhiawF1OyFk9aF/oGgAH9MqxASIReAyORX1UkG9WdrXcZQr3Fakta9DNWf2+P5zeUDwHL1PHTW0WBiZaShsk9zt71QKYgkQmOObUWi6NLZ3bHp+0LjR449EgK6ByY5tkI7jPIamvHIUBT0SB85GPXVU5MJrLHsyNxMGWYilQHhbB4+wolgZWdg/h+jJrBlMLmlhXGGuPtR9f3Rm3LzR4gLRM1QSU2XDClRPWWADLrBpSM/jdw8fCNIWvLJjV4AFd6cHcEMzfQcvgzQl4zRRPm5kupP2h695ftRZYAMhj3GaVRVnE905+O28nw+Uw84oRHDFtLSaCSWGkLa01owa9Py603PVaK0EVocbKGfDsdk+zG4oh5RrHkl6aMywCM5Lf7hpwM4SreXAc4imIsa4qnB2dFNvtNHt+FyKZ9C6b4MxcEYjhRAkuseRsdPrxQh/yNHK7ewlmGI2f0hICzUEP5ibi4DoDtxE32C97GVjMHpGiSzPPfGSoiVwSAJIWeLAsrZs9/aEDzGnu02wYp4rxQFASTjAXCHgWGOBjTr6WgWIWKqGMmluvJYLZa+ZG4tKEBPcLpE3QEOLMRfQ6O8DcCRU2WgNbCcRcjupqVleA5pa8v2wH0+uJZz5VQ4h+IoIjdA1Wgl7S7PKPYL7LgMX3djlYWSqOAwfubA/mJuJgq+l/r5p6vmbeEJ46StERmnyhwBstqAXtTAS4sXVVl3VlK3u/dSHsTKq9wpluzYwG3Gzi2D1BjFZo5vNMUxvuwi2hxiNzCGJPejA3EJcJUeD9MJw11LxlKjBJR7vWe3dCnOdXSEwAMWRUjIAGi6Kys+J2O5jTVPCpTmOfxpdgMobp7U1DhY/AfJhlipo4o9G+EBMucA+oB3O9ePE6ZaAwoCgCw3SKU53Qcpp2MF/jxmqIDTAtgDkuSgBzBmYT3viyHUzAJB76jFosHCLYr1bRBP5zb8VTPZwfZTEdHrJJqCwBR6nsNXMDcbAdpkSDiuBZCTba5wILpwWGDC337jAI+sEBwkpOIOZRVQGYpatc2WHZPoAvy/0wf0XkPuCovU81lWbPJCsm2y6/Xyxe7vvhPD/0RxlDj1n+ctqD2RFeXEZ0+xNFNEUUIbxUsknlKgthaCuYWwqC/j0gV8ASdbgCnaxLIFkwnq3rni0Wi0nu8zyOjj3R8RNCh3E2PVDFCpt55bu5/+fgmZ4eHYJvHXqwt3bca+Y6cbAFTgnxBA8yIWgAjrWjAv4xgaEtVWAXoQCVijgFPg6BaHnl3NtZWZRVWcw6wJwvjg7T/HGm5Z1I8X8Q/9gfMno3vbXqqaib1afb25U7Of1qWSkhXE+za8Xl04hoNuHgbggScuKMGWEnIBPZpKUK7Bw3CnCTXaNP67gVrqhmswrsWlG1vvIPR4vF/BU5wpS+bxevhi91SnjuVZwdrHjI0ysXKN68QHFwcaWu+9BkrTjY0kqROCJNXV7I+MgAzbrSSGH3V4M5eD3FLfPmDsaaYTYjXuAH4MoON+X88XyRH2VTTAPDUr3FQrnvFi9Tz/ZWDnaD3/8x7BcXF58TmJ/peeZTnWoS0yYxR4SaBQYj+UK4Y5u05M0+m4ghOC8KszF3I8oBeODniIqRq8oXreviPKhMg98cN2BmWekgjgzcyeCzT/f//zicHnyIvU6pxhmLuCOrw8hgvGEbrn2x+l4AcPeQkCCBSP5tRA3BcgaSUrFXlKN2MM8Ila6e1eD7HoNBHNw8vbhYnoDSLf/b3h3ztm2EARjW0AKFvTjoUlQbeWbSjqToCBmp8znZArFMA48Sc4RWQyDhrXCihvAYFCG0aWkh0Ivm8M/1TnY2JlkCiLJfb68BwwYfi5T48Ugwv0cefvpj4gtz0FT2MBg6iUqE+Uxnn7hmdrfD9kstjzKVns2n/qnZrS7KyAntc22d2LwjdsfD8OWXf29vtYXbNGan+fkKlGZP9PYB80qF8Xgk5d09gF77CxEY1ThZhLH/pB3zl1SlKro4yWXwbF16dgwajBZvn10du+PA/WtvQO4b5idvlIRjV0p7+cf2o4b5fGlv0m73uWHSfkX7z3meylGuzH+Am5R/n9rL+Z6v1+G/dtVR/BLMHeVP0g0S37yddYWRNMc+s8e0tylNAvvYvbAd84equFATz9P2hhbu1TyScTosD17F2o4qwdzV8zN/NMfK2JNz6frD8q0cichLhTuQxtTeRK/96QnvC53Li8fKfEwUTpTIwvEnyej8vQzsSaRzMHeE+Wq7+tnLJ7E9UMo0Oj5JPTsPs48P9sP2h9T8qVOtPsxy+0Qvx586ufamSqdiEJkv53cwd4T5mz3jrTJ9OghiNxwr5/lJmqm5OBZKRGKUtP1s31O5Uh8uCxkJP7KnwrPZfPvkxmk2cRS72V1hPp6kSmfF7GMWSRENhFMUVXWW6yf+QEwct/WVeTS7O4NTFLqIAnew1MuJo7MsGg7c880jMHeE+TTXqbSYUtiT7ULoTC+1joL4TGo9an0DdLSVrCrLORfXN4/+exP2bqdT20uuwNxRPjUq+ax68Y9rbzTrnnhRNl2mOsuzXF4u37Qv6XsX2bllvS7rVb24rle/3vQ3915vD16Z75S+3WVWdqRRqRcX2TTTZveZfSyKyc2m9Wf7m6bfmK/+57M4mwegtweYvV7Tq8txViwvl8WyymQYHCevy/rAfLdebb62CuyB6e3D6by7HenBorxel7Hjlsn2xmbbV17zoLm+nR291PKwuX3B1fX16rDp5h/Zqeztxd/bNHDdG0wSTDBJMEkwSTBJMMEkwSTBJMEkwQST7Comw0CG0ySYJJgkmGCSYJJgkmCSYIJJgkmCSYJJgskqMJLhNAkmCSaYbBgwSTBJMEkwwSTBJMEkwSTBBJPsMibDQIbTJJgkmCSYYJJgkmCSYJJggkmCSYJJgkmCySowkuE0CSYJJphsGDBJMEkwSTDBJMEkwSTBJMEEk+wyJsNAhtMkmCSYJJhgkmCSYJJgkmCCSYJJgkmCSYLJKjCS4TQJJgkmmGwYMEkwSTBJMMEkwSTBJMEkwQST7DImw0CG0ySYJJgkmGCSYJJgkmCSYIJJgkmCSYJJgskqMJLhNAkmCSaYbBgwSTBJMEkwwSTBJMEkwSTBBJPsMibDQIbTJJgkmCSYYJJgkmCSYJJggkmCSYJJgkmCySowkuE0CSYJJphsGDBJMEkwSTDBJMEkwSTBJMEEk+wyJsNAhtMkmCSYJJhgkmCSYJJgkmCCSYJJgkmCSYLJKjCyo/k/WElOoDjEdDQAAAAASUVORK5CYIJQSwMEFAAGAAgAAAAhALb0Z5jSBgAAySAAABUAAAB3b3JkL3RoZW1lL3RoZW1lMS54bWzsWUuLG0cQvgfyH4a5y3rN6GGsNdJI8mvXNt61g4+9UmumrZ5p0d3atTCGYJ9yCQSckEMMueUQQgwxxOSSH2OwSZwfkeoeSTMt9cSPXYMJu4JVP76q/rqquro0c+Hi/Zg6R5gLwpKOWz1XcR2cjNiYJGHHvX0wLLVcR0iUjBFlCe64Cyzcizuff3YBnZcRjrED8ok4jzpuJOXsfLksRjCMxDk2wwnMTRiPkYQuD8tjjo5Bb0zLtUqlUY4RSVwnQTGovTGZkBF2DpRKd2elfEDhXyKFGhhRvq9UY0NCY8fTqvoSCxFQ7hwh2nFhnTE7PsD3petQJCRMdNyK/nPLOxfKayEqC2RzckP9t5RbCoynNS3Hw8O1oOf5XqO71q8BVG7jBs1BY9BY69MANBrBTlMups5mLfCW2BwobVp095v9etXA5/TXt/BdX30MvAalTW8LPxwGmQ1zoLTpb+H9XrvXN/VrUNpsbOGblW7faxp4DYooSaZb6IrfqAer3a4hE0YvW+Ft3xs2a0t4hirnoiuVT2RRrMXoHuNDAGjnIkkSRy5meIJGgAsQJYecOLskjCDwZihhAoYrtcqwUof/6uPplvYoOo9RTjodGomtIcXHESNOZrLjXgWtbg7y6sWLl4+ev3z0+8vHj18++nW59rbcZZSEebk3P33zz9Mvnb9/+/HNk2/teJHHv/7lq9d//Plf6qVB67tnr58/e/X913/9/MQC73J0mIcfkBgL5zo+dm6xGDZoWQAf8veTOIgQyUt0k1CgBCkZC3ogIwN9fYEosuB62LTjHQ7pwga8NL9nEN6P+FwSC/BaFBvAPcZoj3Hrnq6ptfJWmCehfXE+z+NuIXRkWzvY8PJgPoO4JzaVQYQNmjcpuByFOMHSUXNsirFF7C4hhl33yIgzwSbSuUucHiJWkxyQQyOaMqHLJAa/LGwEwd+GbfbuOD1Gber7+MhEwtlA1KYSU8OMl9BcotjKGMU0j9xFMrKR3F/wkWFwIcHTIabMGYyxEDaZG3xh0L0Gacbu9j26iE0kl2RqQ+4ixvLIPpsGEYpnVs4kifLYK2IKIYqcm0xaSTDzhKg++AElhe6+Q7Dh7ref7duQhuwBombm3HYkMDPP44JOELYp7/LYSLFdTqzR0ZuHRmjvYkzRMRpj7Ny+YsOzmWHzjPTVCLLKZWyzzVVkxqrqJ1hAraSKG4tjiTBCdh+HrIDP3mIj8SxQEiNepPn61AyZAVx1sTVe6WhqpFLC1aG1k7ghYmN/hVpvRsgIK9UX9nhdcMN/73LGQObeB8jg95aBxP7OtjlA1FggC5gDBFWGLd2CiOH+TEQdJy02t8pNzEObuaG8UfTEJHlrBbRR+/gfr/aBCuPVD08t2NOpd+zAk1Q6Rclks74pwm1WNQHjY/LpFzV9NE9uYrhHLNCzmuaspvnf1zRF5/mskjmrZM4qGbvIR6hksuJFPwJaPejRWuLCpz4TQum+XFC8K3TZI+Dsj4cwqDtaaP2QaRZBc7mcgQs50m2HM/kFkdF+hGawTFWvEIql6lA4MyagcNLDVt1qgs7jPTZOR6vV1XNNEEAyG4fCazUOZZpMRxvN7AHeWr3uhfpB64qAkn0fErnFTBJ1C4nmavAtJPTOToVF28KipdQXstBfS6/A5eQg9Ujc91JGEG4Q0mPlp1R+5d1T93SRMc1t1yzbayuup+Npg0Qu3EwSuTCM4PLYHD5lX7czlxr0lCm2aTRbH8PXKols5AaamD3nGM5c3Qc1IzTruBP4yQTNeAb6hMpUiIZJxx3JpaE/JLPMuJB9JKIUpqfS/cdEYu5QEkOs591Ak4xbtdZUe/xEybUrn57l9FfeyXgywSNZMJJ1YS5VYp09IVh12BxI70fjY+eQzvktBIbym1VlwDERcm3NMeG54M6suJGulkfReN+SHVFEZxFa3ij5ZJ7CdXtNJ7cPzXRzV2Z/uZnDUDnpxLfu24XURC5pFlwg6ta054+Pd8nnWGV532CVpu7NXNde5bqiW+LkF0KOWraYQU0xtlDLRk1qp1gQ5JZbh2bRHXHat8Fm1KoLYlVX6t7Wi212eA8ivw/V6pxKoanCrxaOgtUryTQT6NFVdrkvnTknHfdBxe96Qc0PSpWWPyh5da9Savndeqnr+/XqwK9W+r3aQzCKjOKqn649hB/7dLF8b6/Ht97dx6tS+9yIxWWm6+CyFtbv7qu14nf3DgHLPGjUhu16u9cotevdYcnr91qldtDolfqNoNkf9gO/1R4+dJ0jDfa69cBrDFqlRjUISl6joui32qWmV6t1vWa3NfC6D5e2hp2vvlfm1bx2/gUAAP//AwBQSwMEFAAGAAgAAAAhAPp+kaJHBAAAoQwAABEAAAB3b3JkL3NldHRpbmdzLnhtbLRX227bOBB9X2D/wdDzOrJuTizUKRJ7vUkRt0WdYp8pkbKJ8CKQlB232H/fISVaThMUcYu8WNRczgyHhzPyu/ePnA22RGkqxTSIzkbBgIhSYirW0+Dr/WJ4EQy0QQIjJgWZBnuig/eXf/7xbpdrYgyY6QFACJ3zchpsjKnzMNTlhnCkz2RNBCgrqTgy8KrWIUfqoamHpeQ1MrSgjJp9GI9G46CDkdOgUSLvIIaclkpqWRnrksuqoiXpHt5DvSZu6zKXZcOJMC5iqAiDHKTQG1prj8Z/FQ2UGw+y/dkmtpx5u100esV2d1Lhg8dr0rMOtZIl0RoOiDOfIBV94PQZ0CH2GcTutuigwD0audVx5tlpAPEzgHFJHk/DuOgwQvA8xqH4NJzxAYf2hY3Gv5bMEQBuToKIE5+HfVj3IyyNDd6cBufPKLS+yKAN0gdGtogVOw0xPUJsCcZk+XCMSU4rWnYA3PP+DPXztF5gdau6o4VCqu0ZHaV5md+uhVSoYJAOUHsA7By47OwvHLJ9uCV5dHJb225RMbuA0l9CS/smJR/s8pqoEu419MPRKAitAm6TrFYGGUDM1wpx6GPToGQEidYAkwo1zNyjYmVkDUZbBJs6jzv/coMUKg1RqxqVcCdnUhglmbfD8qM0M+iJCq5s5+E6ZL9atd0WPATisM0nHXQpMbTDXd4o+vrzsA4uepQdh/wxkITpoCgm97a8K7NnZAHJr+g3ciXwh0YbCoiuj/5GBj9LgAgb+RMQ4n5fkwVBpoEyvVEwdxILRuslVUqqW4GBCG8WjFYVURCAArGWQB+q5M7V+YYgDEP5jeI2mvwLxnAfk3ug5cO1NEbym329gVr/3kk6vofH9IVPC6z94ouU5mA6Op+li0lHPqvtNVkcz5L4Rc1VkqTzFzXXSTq5eknTxwkP+fDcDuzPyq8sqQe89ZghXiiKBks70kNrUaiHayq8viDQl8ixZtUUXjkctgrNEWMLKK9XuNLwHFNdz0nl1myJ1LrH7SzUi1LoMB8OWLY9EfWPkk3dancK1S1ZvUmUpp0nFeaOci/XTbHyXgI66ZGqEfjTVrk69eXZ5QYO3136O+RI5GyJGN5+7EjG1MoShCxRXbc8K9bRNGB0vTGRpYaBNwxffu6lWMedLna6uNW5F1TanYF1t+hlsZcd2SVelvSy1MvSXpZ5WdbLxl42trINdBbFqHgAyvullVeSMbkj+KbXPxO1RdAbVJN5OwWAXrIVdGNBD7Y5eYSBQjA18EFdU8zRo50v8di6d9YM7WVjnthanTWunyLY8d5d8vCJs6P4D7nY6VRSoONqz4t+6Jy1iTOqoUHUMJ+MVF73l9NFaY5leWvHZ9pxMUovstF1O9WizM0143oInPsXUl0jTXCn865Z6/r97+QqO59cTIbzdBQP0/NkNrxIrs6H8SSbjOfzUZal8/+6S+r/W1z+DwAA//8DAFBLAwQUAAYACAAAACEA8iuAUhEQAAD5pgAADwAAAHdvcmQvc3R5bGVzLnhtbOxd23LbOBJ936r9B5aedh8ytixZvtR4pmwn3rg2yXgiZ+cZIiGLY4rUklQcz9cvbpQgNUGxwbbGk9pKVSxe+gDE6dNAgxf8+PO3eRJ85XkRZ+lFr//DYS/gaZhFcfpw0ftyf/PmtBcUJUsjlmQpv+g986L3809//9uPT+dF+ZzwIhAAaXE+Dy96s7JcnB8cFOGMz1nxQ7bgqTg4zfI5K8Vm/nAwZ/njcvEmzOYLVsaTOInL54Ojw8NRz8DkbVCy6TQO+dssXM55Wir7g5wnAjFLi1m8KCq0pzZoT1keLfIs5EUhLnqeaLw5i9MVTH8IgOZxmGdFNi1/EBdjaqSghHn/UP2aJ2uAYxzAEQAYhfwbDuPUYBwISxsnjnA4oxVOHFk4fpWxAKIlCuJoUNVD/pHmFlYRldEMB1dxdCBtWclmrJhtIk4THOLQQtQOlmTho43JcY12vAJ8nksO5+H57UOa5WySCCThlYFwrEABy/8FP/KP+sm/qf2yWcyPaSJ/iFb7SUg3ysK3fMqWSVnIzfwuN5tmS/25ydKyCJ7OWRHG8b2oryh0Hovy31+mRdwTRzgryssiZrUHZ/JH7ZGwKK3dV3EU9w5kiY88T8Xhr0w0/JHeVfyx2jGs9lzLSm3sS1j6UO3j6ZvbT3bl1K4vY7lrIoq66LH8zfhSGfaH50n8wMplLuKY3FIIOtzl0bW4fv6tXLJEnnxgGkb/tZprsb2larlgYawqxaYlF1GtPzqUNUhiGUSPTk6rjc9LySVblpkpRAHovyvYA8CYCHYi9I11BBZH+fSD8DUejUtx4KKnyhI7v9ze5XGWiyh70Ts7MzvHfB6/j6OIp9aJ6SyO+G8znn4peLTe/+uNcmSzI8yWqfg9OBkpL0qK6N23kC9k3BVHUyY5/SQNEnn2Ml4Xrsz/W4H1DW119jPOZOcT9LchVPVREEfSorCuth5zuXXt6ixUQYN9FTTcV0HH+ypotK+CTvZVkJL2PgpSMC9ZUJxGoh9R58NiAOouHIca0TgOsaFxHFpC4zikgsZxKAGN43B0NI7Dj9E4DjdF4JRZ6PJCy9kHDm9vxt3dR/jh7u4S/HB39wB+uLsDvh/u7vjuh7s7nPvh7o7efri7gzUeVw+1glshs7TsrLJplpVpVvJADno7o7FUYKmMnAZPdno8J7lIAhgd2UxH3BktZGp7t4cokfr356VMHINsGkzjB5nydK44T7/yJFvwgEWRwCMEzLlIyhwt4uPTOZ/ynKchp3RsOlCZCQbpcj4h8M0FeyDD4mlE3HwVIklQWDm0yJ9nUiQxgVPPWZhn3auWMbL48CEuureVBAmulknCibA+0biYwuqeGyiY7qmBgumeGSiY7omBxRlVExk0opYyaEQNZtCI2k37J1W7GTSidjNoRO1m0Lq3231cJirE26OOfvu5u+skk/dQOtdjHD+kala2M5KZMw3uWM4ecraYBXJWux7WvmZsOVdZ9BzcU/RpKySqcb1yETmXHafL7g26gUYlrhUekbxWeEQCW+F1l9hHMUyWA7T3NPnMeDkpa0WrkFqJdsySpR7QdlcbK7t72FoAN3FekMmgHpbAgz/J4aykkyLyrWvZvWJrrO6y2o5KpNUzkAS1lDdcacLw++cFz0Va9tgZ6SZLkuyJR3SI4zLPtK/Zkj9SlLSS/Lv5YsaKWOVKGxDtu/rq6YvgI1t0vqC7hMUpDW/v3sxZnAR0I4j39x8/BPfZQqaZsmFoAK+ysszmZJhmJvAfv/HJP2kqeCmS4PSZ6GoviaaHFNh1TNDJaKQsIkISw8w4jUn6UIX3b/48yVge0aDd5Vw/j1JyIsQxmy/0oINAWyIuPon4QzAaUnj/YXks54WoRHVPAmZNGxbLye887B7qPmUByczQL8tSzT+qoa6ypoPrPkzYgOs+RFBsiu5B+i/BxW7Adb/YDTiqi71OWFHEzluo3nhUl1vhUV9v9+TP4GVJlk+XCV0DVoBkLVgBkjVhliznaUF5xQqP8IIVHvX1ErqMwiOYklN4/8rjiIwMBUbFhAKjokGBUXGgwEgJ6P6EjgXW/TEdC6z7szoajGgIYIFR+Rlp9090l8cCo/IzBUblZwqMys8UGJWfDd4GfDoVg2C6LsaCpPI5C5Kuo0lLPl9kOcufiSDfJfyBEUyQarS7PJvKN2GyVD/ETQAp56gTwsG2hqMi+Tc+IauaxKKsF8GMKEuSLCOaW1t3OMpy89m1XWbqTZDOVbhLWMhnWRLx3HFNbluRL4/1axnb1VfVaDXt+SF+mJXBeLaa7bdhRoc7LauEfcNsd4F1bT4yr8jUmn3kUbycVxWFL1OMBu2NlUdvGFev3TQYr0cSG5bHLS1hmaPdlutR8oblSUtLWOZpS0ul0w3LJj28ZfljrSOcNPnPKsdzON9JkxetjGuLbXKklWWdC540edGGVILLMJR3CyA77TTjtm8nHrc9RkVuFIyc3CitdeWGaBLYZ/41lj07Jmiq8lZPT4C4rwbRrSLnr8tMz9tv3HBq/1LXrRg4pQUPanEG7W9cbUQZdzu2DjduiNZxxw3ROgC5IVpFIqc5KiS5UVrHJjdE6yDlhkBHK9gj4KIVtMdFK2jvE60gik+06jAKcEO0Hg64IdBChRBooXYYKbghUEIF5l5ChShooUIItFAhBFqocACGEyq0xwkV2vsIFaL4CBWioIUKIdBChRBooUIItFAhBFqonmN7p7mXUCEKWqgQAi1UCIEWqhovdhAqtMcJFdr7CBWi+AgVoqCFCiHQQoUQaKFCCLRQIQRaqBACJVRg7iVUiIIWKoRACxVCoIWqXzX0Fyq0xwkV2vsIFaL4CBWioIUKIdBChRBooUIItFAhBFqoEAIlVGDuJVSIghYqhEALFUKghapuFnYQKrTHCRXa+wgVovgIFaKghQoh0EKFEGihQgi0UCEEWqgQAiVUYO4lVIiCFiqEQAsVQjT5p7lF6XrMvo+f9XQ+sd/+1pWp1Gf7VW4batAeqqqVG6v9uwhXWfYY1L54OFD5RjuQeJLEmZqidtxWt3HVIxGoG5+/XDe/4WOjd/zoknkXQt0zBeDDtpZgTmXY5PK2JUjyhk2ebluCUeewKfralqAbHDYFXaXL6qEU0R0B46YwYxn3HeZN0doyh03cFKMtQ9jCTZHZMoQN3BSPLcPjQAbnbevjlu00Wj1fChCa3NFCOHEjNLkl5KoKx1AYbUlzI7Rlz43QlkY3AopPJwyeWDcUmmE3lB/VUGZYqv2F6kbAUg0RvKgGMP5UQyhvqiGUH9UwMGKphghYqv2DsxvBi2oA4081hPKmGkL5UQ27MizVEAFLNUTAUt2xQ3bC+FMNobyphlB+VMPBHZZqiIClGiJgqYYIXlQDGH+qIZQ31RDKj2qQJaOphghYqiEClmqI4EU1gPGnGkJ5Uw2hmqhWsygbVKMYtsxxgzDLENchW4a44GwZemRLlrVntmQheGZLkKuKc1y2ZJPmRmjLnhuhLY1uBBSfThg8sW4oNMNuKD+qcdlSHdX+QnUjYKnGZUtOqnHZUiPVuGypkWpctuSmGpct1VGNy5bqqPYPzm4EL6px2VIj1bhsqZFqXLbkphqXLdVRjcuW6qjGZUt1VHfskJ0w/lTjsqVGqnHZkptqXLZURzUuW6qjGpct1VGNy5acVOOypUaqcdlSI9W4bMlNNS5bqqMaly3VUY3LluqoxmVLTqpx2VIj1bhsqZFqXLb0UZjEBJ+AGs9ZXgZ034t7z4pZybp/nPBLmvMiS77yKKC91A+oqzx42lj+SmKrpQjF+aVoM/kFdOt1pUh/AdYAqhNvo9UyVdJY1iQwq4eZ3arC5natLlEZ7ihqBW7uFfcB/HpxK1XChImr+kW2Big8lR9GrNkvHaLaXxVzPWO5Prp21eocI8b1tTyd50UcVYcPD0+uhzdn5narWbzskfPFJ1G+2ic3BD+8UFvrdc0m8ptiogUGemEzs8zZqVFtpr/a9OFrsirJUGfKaFxkjv3esMicPPjO7JPHN9aZ27BcrzMnd1+t1pkLpcqreh3dHA/PlM7VySoCXPSY0r9yGbVbPpQigK5uNMJ6WbrqZrO9LJ3eZy0Y5+M8R07nMSGIxnmOWjjPWpb6vA1RvrB7mXXzdrpXFRm+M/caGLJt99L7OrrXwOle5nEPGvcafCfuVTW5w712OdE+XOXIjNw2FshU+zq6ytDpKub5HhpXGb5yVzm1PaUK+9BTlHzoPSXW/1/r2nX1m44ecez0CNO+NB5x/H14hFLJ64sdHX1ALwFb5wMmi6XxgdEr94Gh7QNOF1AF7DUoHJ/Jf9sOIVddWrvDfSxX871UfHX0hhOnN5gZCRpvOPkuvKFq8JcMCHvm/9TJvxmV0PB/+kr538W4EsF+BwUn8l8b/t9SjBHPnPwbVmj4P/uL8l818YsOAcgZD0Vjs9B8mN0xj2YWWFp9IUgtr7TtC45VmBw8mskxQJy7oqWcvm2opJrebZzx0zPATs9q7VrlJNHcih+3qfSsJ+kWq5pG35iGEseveZJ8ZPrsbOE+NeFTqQ9xtH+oPsC5dXyi15Jw2ufqpoMT4GCzMnqz2TH06pKxfhvGOcEqZ9Zrmlu9mtW1pVs6bbgsRNOM5Qnb9duYPN2upTkY9IN1wNmKYLWO74pblUu7YpY7Cv1/nhRNqZ7SdFF6RESpmZhr2w19/wx3mapEMqxnFV0MD4gYNhOh9Az/WRm/zVaX2UIkW3piz8XWkIgtMxf5etja94wdkhU9ueZi5ZiIFdOm34+GyHnQE1wuHkZEPJg5ub+EOuinLpCU6FkmFyUnRJSYibFXKo0/nQQ91eMi4ZSIBNML/jV6jZdN8HdTomdfXJScEVFiWv61dhl7mlfTX8TYbmu9t66JsRNqCmlNWM0sjEnYUJNlYEZM3yKTs2Gi6fTsuNz4vJROxpZlVjVxKptwyRLzhX7dcq/gYY71FamrflM1yyPPV22/HktXe45Nf2uPrvU+OlGuGaz1kq5qtFzN7RyvM6vdP2f1Gl4tzr1N0OoAhZIrsEYxmwkolJjT5Vz/iBP4nJU5+MJz2thRCOC+by5pv4nvBiUu8rsKdNOJ3Jy/8oHjC1NWr0y9iMA2M3ovhSYVUpMgj8xgxrN3tR9fU2f8HlaWMnflqlygzYax5fBQ/mvDGnUavG6qWjq6qsTi1M3CTonsteXqXVbeNVmvw7HdVuothvXhXT4Mm2Jg5s9QDhmrO1zy/pT8pp5xxaaxXEt3WV20+dDc6ut325cNPo+Hc5Qaj0B1lLu9Y4/PZZm2qA9tm6un7HKPNiHOLq4p0g188ojFVaT+6vui6rxCeJJZh/sP+Uyd/CH8S8YTpT7V7J7T4qs7qC9ckpSBubJdL1LILe1WlsZOR6o26oau3lKndA3+f+o0KPCjRtft2h1siGSHx7463TfGyPW3OF0NuD6ja5SsbvWhouREl2paqxBBJblmC5q2A4NIVTRs0epX8dP/AAAA//8DAFBLAwQUAAYACAAAACEAJt76SG8BAAAtBAAAFAAAAHdvcmQvd2ViU2V0dGluZ3MueG1snNPdbsIgFADg+yV7h4Z7pTo1S2M1WRaX3SxLtj0AwqklAqcBXHVPP6jV1Xhjd1MO0PPl8Ddf7rVKvsE6iSYno2FKEjAchTSbnHx9rgaPJHGeGcEUGsjJARxZLu7v5nVWw/oDvA9/uiQoxmWa56T0vsoodbwEzdwQKzBhskCrmQ9du6Ga2e2uGnDUFfNyLZX0BzpO0xlpGXuLgkUhOTwj32kwvsmnFlQQ0bhSVu6k1bdoNVpRWeTgXFiPVkdPM2nOzGhyBWnJLTos/DAspq2ooUL6KG0irf6AaT9gfAXMOOz7GY+tQUNm15GinzM7O1J0nP8V0wHErhcxfjjVEZuY3rGc8KLsx53OiMZc5lnJXHkpFqqfOOmIxwumkG+7JvTbtOkZPOh4hppnrxuDlq1VkMKtTMLFSho4fsP5xKYJYd+Mx21pg0LFIOzaIrxfrLzU8gdWaJ8s1g4sjcNMKazf315Ch1488sUvAAAA//8DAFBLAwQUAAYACAAAACEAPns2cxACAAApBwAAEgAAAHdvcmQvZm9udFRhYmxlLnhtbNyTTY+bMBCG75X6H5DvGwz52DRaslLbjVSp6qHa/gDHGLDWH8jjhOTfd2xIlipaaemhh3Iw43c8D/br4eHxpFVyFA6kNQXJZpQkwnBbSlMX5Nfz7m5NEvDMlExZIwpyFkAetx8/PHSbyhoPCdYb2GhekMb7dpOmwBuhGcxsKwwmK+s08zh1daqZezm0d9zqlnm5l0r6c5pTuiIDxr2HYqtKcvHV8oMWxsf61AmFRGugkS1caN17aJ11ZessFwB4Zq16nmbSXDHZ4gakJXcWbOVneJhhRxGF5RmNkVavgOU0QH4DWHFxmsZYD4wUK8ccWU7jrK4cWY44f7eZEaA8TELk88s+wiuUj1hQ+rKZhrvcURpqmWcNg+ZPYqWmERcjYt9gyvKXMVNMM215BZ51uEPNN99qYx3bKyRhVybYWEkEhxHvJ7xiKE5RD7YMQaVCgK5thz836TaGaQR9YUrunYyJlhkLIsPckeHx0aYdXdJgV04XdB5GkoaFvGEORID0C2kvV0xLdb6o0EmAPtFKz5uLfmROhkP0KZA1Jg6wpwV5WlCaP+12pFcy3B3+jvni/vOg5OFb8fk0KPOrQoPCIydOs57DI+e6Br+Z9g7cOPEstYDkh+iSn1Yz84YjOV2hE0v0Izgzn+SIi9xJjtAbR1C5Xy//iSNDbyTfZd34Nzsk9MV/2iFDANvfAAAA//8DAFBLAwQUAAYACAAAACEAPoOhsnoBAAAWAwAAEQAIAWRvY1Byb3BzL2NvcmUueG1sIKIEASigAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAjJJNT8MwDIbvSPyHKvcuzRgDqq6ID+3EpEkMgbiFxIxAk0aJt27/nrRdOzY4cLP9vn6S2MmuN7qI1uC8Ks2EsEFCIjCilMosJ+RpMY0vSeSRG8mL0sCEbMGT6/z0JBM2FaWDuSstOFTgo0AyPhV2Qj4QbUqpFx+guR8Ehwnie+k0x5C6JbVcfPEl0GGSjKkG5JIjpzUwtj2R7JBS9Ei7ckUDkIJCARoMesoGjO69CE77Pxsa5YdTK9xa+NPaib1741VvrKpqUJ011nB/Rl9mD4/NU2Nl6lkJIHkmRYoKC8gzug9D5FdvnyCwLfdJiIUDjqXLb6RWplG7Sj3rL9hWpZM+9B1kwSbBC6cshg221INCcBfc4yys9F2BvN12B/wWaq+Dtar/Qj5sHH3aceZOGQSZD5PhecySmI0WyVU6ukiT5LVndqZst432JSCjMMW0nXmnPJ/d3S+m5Jg3bnlH/Xug3t36f0TGUnZE7ADtPA9/cv4NAAD//wMAUEsDBBQABgAIAAAAIQDQ/IFM1gEAANgDAAAQAAgBZG9jUHJvcHMvYXBwLnhtbCCiBAEooAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJxTwW7bMAy9D9g/GLo3SoI2WwNFxZBi6GFbA8Rtz5pMx8JkSZBYo9nXj7YbT1l7mk/vkdTTIymLm5fWFh3EZLzbsMVszgpw2lfGHTbsofx68ZkVCZWrlPUONuwIid3Ijx/ELvoAEQ2kgiRc2rAGMaw5T7qBVqUZpR1lah9bhUTjgfu6NhpuvX5uwSFfzucrDi8IroLqIkyCbFRcd/i/opXXvb/0WB4D6UlRQhusQpA/+pNW8CkgSo/KlqYFeT2n+MTETh0gyYXgIxBPPlbEF0vBRyi2jYpKI01Pri6vBM+4+BKCNVohzVV+Nzr65Gss7gezRX9e8LxEUAN70M/R4FGSj5yKb8aRAbpgBOQsqkNUoXm1NzGx18rCllqXtbIJBP8bEHeg+rXulOn9dbjuQKOPRTK/abFLVvxUCfqBbVinolEO2Vg2kgHbkDDK0qAl7YkPMC/LsbnsTY7gvHAggwfC5+6GG9J9Tb3hO2YXudnBw2g1s5M7O93xj+rWt0E5mi+fEA34V3oIpb/t38brDM+D2dafDDb7oDTt5NPVKt9/lhF7ikJFC512MgXEHXUQba9PZ90BqlPN20T/oh7HH1UuVrM5fcMTOsXoIUx/kPwDAAD//wMAUEsBAi0AFAAGAAgAAAAhAKPvux1lAQAAUgUAABMAAAAAAAAAAAAAAAAAAAAAAFtDb250ZW50X1R5cGVzXS54bWxQSwECLQAUAAYACAAAACEAHpEat+8AAABOAgAACwAAAAAAAAAAAAAAAACeAwAAX3JlbHMvLnJlbHNQSwECLQAUAAYACAAAACEAn4zClvIGAADMFgAAEQAAAAAAAAAAAAAAAAC+BgAAd29yZC9kb2N1bWVudC54bWxQSwECLQAUAAYACAAAACEAATOLbAgBAAC1AwAAHAAAAAAAAAAAAAAAAADfDQAAd29yZC9fcmVscy9kb2N1bWVudC54bWwucmVsc1BLAQItAAoAAAAAAAAAIQA/jxAWIY8AACGPAAAVAAAAAAAAAAAAAAAAACkQAAB3b3JkL21lZGlhL2ltYWdlMS5wbmdQSwECLQAUAAYACAAAACEAtvRnmNIGAADJIAAAFQAAAAAAAAAAAAAAAAB9nwAAd29yZC90aGVtZS90aGVtZTEueG1sUEsBAi0AFAAGAAgAAAAhAPp+kaJHBAAAoQwAABEAAAAAAAAAAAAAAAAAgqYAAHdvcmQvc2V0dGluZ3MueG1sUEsBAi0AFAAGAAgAAAAhAPIrgFIREAAA+aYAAA8AAAAAAAAAAAAAAAAA+KoAAHdvcmQvc3R5bGVzLnhtbFBLAQItABQABgAIAAAAIQAm3vpIbwEAAC0EAAAUAAAAAAAAAAAAAAAAADa7AAB3b3JkL3dlYlNldHRpbmdzLnhtbFBLAQItABQABgAIAAAAIQA+ezZzEAIAACkHAAASAAAAAAAAAAAAAAAAANe8AAB3b3JkL2ZvbnRUYWJsZS54bWxQSwECLQAUAAYACAAAACEAPoOhsnoBAAAWAwAAEQAAAAAAAAAAAAAAAAAXvwAAZG9jUHJvcHMvY29yZS54bWxQSwECLQAUAAYACAAAACEA0PyBTNYBAADYAwAAEAAAAAAAAAAAAAAAAADIwQAAZG9jUHJvcHMvYXBwLnhtbFBLBQYAAAAADAAMAAQDAADUxAAAAAA="

//   //         if (fileTypes === "pdf"){

//   //           const parsedData ="JVBERi0xLjcNCiW1tbW1DQoxIDAgb2JqDQo8PC9UeXBlL0NhdGFsb2cvUGFnZXMgMiAwIFIvTGFuZyhlbikgL1N0cnVjdFRyZWVSb290IDE2IDAgUi9NYXJrSW5mbzw8L01hcmtlZCB0cnVlPj4vTWV0YWRhdGEgMzYgMCBSL1ZpZXdlclByZWZlcmVuY2VzIDM3IDAgUj4+DQplbmRvYmoNCjIgMCBvYmoNCjw8L1R5cGUvUGFnZXMvQ291bnQgMS9LaWRzWyAzIDAgUl0gPj4NCmVuZG9iag0KMyAwIG9iag0KPDwvVHlwZS9QYWdlL1BhcmVudCAyIDAgUi9SZXNvdXJjZXM8PC9Gb250PDwvRjEgNSAwIFIvRjIgOSAwIFI+Pi9FeHRHU3RhdGU8PC9HUzcgNyAwIFIvR1M4IDggMCBSPj4vWE9iamVjdDw8L0ltYWdlMTQgMTQgMCBSPj4vUHJvY1NldFsvUERGL1RleHQvSW1hZ2VCL0ltYWdlQy9JbWFnZUldID4+L01lZGlhQm94WyAwIDAgNTk1LjMyIDg0MS45Ml0gL0NvbnRlbnRzIDQgMCBSL0dyb3VwPDwvVHlwZS9Hcm91cC9TL1RyYW5zcGFyZW5jeS9DUy9EZXZpY2VSR0I+Pi9UYWJzL1MvU3RydWN0UGFyZW50cyAwPj4NCmVuZG9iag0KNCAwIG9iag0KPDwvRmlsdGVyL0ZsYXRlRGVjb2RlL0xlbmd0aCAyNzAwPj4NCnN0cmVhbQ0KeJzNXUtvHDcSvgvQf+hjsoAovh/AYABrJAUO4mCDGMhhsQfD8PoUbx7/H9iqYvd092iKFjYsIr6MZtQWq4r1+OpBznT/828fvkyHw/2709vHSd//8OHL5+mbT1/u3v747fE4PTyept9vb7TS+C/nZCY9hRKUs1P2RhU7/fHp9uaXf0xfbm8e3t/e3D+bydjp/X9ub/BRPZkpWaWtn1LIKsBvfoWHvvs5TZ//hL87faZ3eX733e3Nv76Zvv339P7725sn+HM/3d5MT+9O07Sn00jS6ZwKnugk8l5PlZWgyoWorJuCsaqE/4cq14Eqy8jKF4PEXVB10No9aZMetcmnYzxoY/BtOO5o/askGO2U4SnQrvdyQeXIrmcCcluOAX4s+mgMvD6E450/CHDu4PE8kHWXYbd51s2bmU8QQXzG1+MdygE2vy8d0anSULrufMeoEs920XXXy5vOy6Y8VLGzbiq2tsdCSoxmfEyH/gxbMK3CC7o7x1ZnlVxDn8F+3azPKR7v0rzZ6MWMJv5NIq92zFUcYWPtvbXeghY6ntr+0olF6dLSh2rxYXV6xDeZwmwSIMH60dHoQxUivdd9SXVWI43DROMsBOGGaFBB0AFKeAUHTtgzRjLdaQrH7z8CFS5kAc69b0raPlcDsDX8WbPaBUSDvqTErFwYuOnJKMP7Y7KHZdPx59JbyYtVaWA8cPA4p2gvoz0FhBnp3bnZDejnnUfsLREPz3k+YnWXiEflb+CfE8QLu6BccHXxsGpDb+znU2lF6/68Z6tig/f8sNtqCg5P1Q+ARpiyAojeDjGA8w8D0eCS8iSvTLkiiSXIpWoAhBpqTOxLR4E40KBDIPEB/5cbfIeK+NH40Q+iFQDPtOXVPUh4ReOTCgOFEABpRF4IiwtYUiC0B2R9yQgBMQYpSYABhDRQFAW8oeFFMeu8MRu+wSX0xajGKDeQZ2tgIcfz3MiAi2AhwIaoNL8VLgSJ9MCoyFseuQNUc1iaXGJNEzrTACqfRm4/qLxvqDxuOfKMbn+GvGnd/d7K72xQkVdGgawHAHdp7HjlFpn3m+x5CwXWz5a40BmieyyOjpNISgTJOYlcgKJZQKYzAPIaslGeiv5QUIPe8VZ3xnsSxV4POm8ZnZfPfr3TlPdzkjanWghao17n/AMeH+vlfTBKN/DOAnZxr0Hb3Ubbe7s7zECw+syx7zsHF58T5RWjzGrJK0JSNl1VrrW+EPTxbGFzorlAj94xFnw2Kh1HVXdUaRwpHLNercWGmmWcy4kC2ZXxFmv+w9gG0/YNtsV6DIAcM7+uQP5UqIzQ4nObO8Vd0tS74VEIzV2jBWMJPv5RyrEaeFwHXhArZsyHtba+FJYr0JRpwjirfGEJk8klXFa2IQyQgkExnCJFmEUaizfcIs0N9O5LYvbUfRllKBaij+a34UW1pcqitlkAVhPa7m0wzjqCu6Nk4GykCjSrFnoHONYGVBXDGhF3PqQI1iNcgsdHSihlpVsSeqpaIlF9d5AMF15DBfoRkGwxTgLdtTWx+mviGlxF56QnU9IziltvjPK8v3lRVJ9Nfk4xV1jeOwOJNHEyMjj4UHE/K4ly7rfPElnrDbVbX+cWYq3AzoKSKsUFwK8NICeWNXiNzdDrXUnkNey8nswUVsgsHQLdCNDE1/Pdd20LEMkO5NUGyok4XhEwY7BbOk29sY8Bq08j99YXyrw5freBfcYAYjlCcpj9MpR0rzngyFceqVnZNK0Waw5LD08LtG+0pQGsUezigBnmNpxibRMLCiPzsJdQ59rCc9i2Gca+d9QuYdl/2cPv3qlKZuyOJ9/c8VpXqeXaBSH03uViW7ssk1AjVm7s9NqnJLgYn+f5vMf+Y4uYNAZ+B0SSRhwLY4PlpmK92DdqwabCZuIOWG+bWlKjTDhs1aBaIJnKNMzWtguBFoaG0D7Q5XljlWlow+Lx0dflE/mCvCsTSE70ehwm4aO9UDYVVOEjPm36Uk/qjSN90lT8Hbb5CN4avC6u4DzZ3nl5LJAMhM1LKggO1xnGpmtyXPU+ChQIwKMSgGVoEEgDa9rJ8bwd4V8mUy+GcZbRrM6zCNhAwkLAMEn4gKdFWEE8Vds+N1V698siKDu7vECipCkFHyZdcCWG1zOt/U6nJCstmMTkMI51PCUTW5r1t6vC25CUHymhqGkSkpPQnFjMx4g65zdFmTSQ1WxUbrG6GXq+GADbfyQz/zVPqI2ShnOG0CUnjfC4yTeqmYTH1STAZIJc3unARWZeNbq7ZJfiWOGj6jesPLyputZoocOv4jYlfCN7XMXlodgIj8e0sJHN6zC60Sv0lxin8XEw74nnnWY7dJ6bhTSK3zvLzaaNFoSQvyYL/NuMpeMsV2GpEhgdi9Q24KSweID0uK/44CiFHCw2Q0UAKDzGhiJsTzQvU3SbSRKpIUJrNB0WGCUHi11Yw8uhpsIVoG7PLc8DlduOUn9wComSu06a+NQZIlU8I8TJZXd5hVAHIBdKJ4apQrE0W8Z6hYc9GBMIfs4EGtAfxbIzdVaFY5mKnaWGACoGnY5L61hix13INCg0jH3wuamx45XHM/rrjrtzpEMow9gFg0oNX3c+iFVL27vbeJbjCp3PaOQWQQKnMgyNCbIC2HR8qIut11KYlcu/PKAyXutF3PuMA1Ej3NVD2l8dlSJpGH+QH5QyjgalOFoFLi+K2GxhZXPRDCiyuSBeYdSgRgAY0q1VLPfXx8Sqw+i98SUhDcNYt1rjJPVXN/71DeE6XC17t8V8+844KUHCnMP19V4mzLpz4c5mx64uhoUrEGX14qKGny4yyDWGdi8pxoHW4ZzH+MRKYVu+D/o8KLO76WmbSIvg56IRP4+TSXEq8Nq4hsQKHBYRdR+2BhgfeLad7w1YrMVG9TAx41le09jWkI42rSkKeV2bj/YibVnC1FrEFTsU6LNWqeEjJVN3n2ngmVXKINBd8iUMxWgLfoVXzzTSzqF6Llt1n15w/PoC0wsWJ0R4fqkcg5hDgFfI0sJIXiGwOZ7VfZypW+2uxpg5Bkmc+c2JUAhDo9A5UIcDqrxc6vhxvUhrLVWJBBxrXYv//gjMRkJgLO/s/ZuExC8qdxdRWfo2znoVzDhZQdZkUktPzkdk7bbrudzFsXafL4cwzifHViFLjK1gO1rzDkDEuPA4ZmoY1/UL+2pbQOTSvnqob5jSeOPxeOhXne7SE7/oh5O2dM70cOa1DAw7PtCAICuC8zl7yu7cRhiCZ+zxrkJtBwoBgkxqCWHvSevtdP27gMGU1l6IwclAp34YyBz2vRA0ibh6ys5wr+AQBEePQEPckrxb/F9EA2mIYbzDuc1xIvARJzFYEcjdq5Jaoheo79bMheNTfPwXMmM9cl+zJY/W2tcZJva+bs2UgkfYri4tfwXZfISRFbQPFMIX+90Esr5kOI1zoBwZQrfERBxeaLiz/S3zwycubYqE0UcZgU0ZR0ma/n03zdE7Jcl4+SqvA/kvrffyG3C04dd7zTfgeMFvC3JgEOFFjew1VAVJqsBbhBfXUDBU/fNMUlypSJautIDMDW9AglBqNY03rBTMn+O68+/W//MRFr5/++uHz5+Mnx7/Oy2L/Q/7ZCeZDQplbmRzdHJlYW0NCmVuZG9iag0KNSAwIG9iag0KPDwvVHlwZS9Gb250L1N1YnR5cGUvVHJ1ZVR5cGUvTmFtZS9GMS9CYXNlRm9udC9CQ0RFRUUrQ2FsaWJyaS9FbmNvZGluZy9XaW5BbnNpRW5jb2RpbmcvRm9udERlc2NyaXB0b3IgNiAwIFIvRmlyc3RDaGFyIDMyL0xhc3RDaGFyIDMyL1dpZHRocyAzNSAwIFI+Pg0KZW5kb2JqDQo2IDAgb2JqDQo8PC9UeXBlL0ZvbnREZXNjcmlwdG9yL0ZvbnROYW1lL0JDREVFRStDYWxpYnJpL0ZsYWdzIDMyL0l0YWxpY0FuZ2xlIDAvQXNjZW50IDc1MC9EZXNjZW50IC0yNTAvQ2FwSGVpZ2h0IDc1MC9BdmdXaWR0aCA1MjEvTWF4V2lkdGggMTc0My9Gb250V2VpZ2h0IDQwMC9YSGVpZ2h0IDI1MC9TdGVtViA1Mi9Gb250QkJveFsgLTUwMyAtMjUwIDEyNDAgNzUwXSAvRm9udEZpbGUyIDMzIDAgUj4+DQplbmRvYmoNCjcgMCBvYmoNCjw8L1R5cGUvRXh0R1N0YXRlL0JNL05vcm1hbC9jYSAxPj4NCmVuZG9iag0KOCAwIG9iag0KPDwvVHlwZS9FeHRHU3RhdGUvQk0vTm9ybWFsL0NBIDE+Pg0KZW5kb2JqDQo5IDAgb2JqDQo8PC9UeXBlL0ZvbnQvU3VidHlwZS9UeXBlMC9CYXNlRm9udC9CQ0RGRUUrQ2FsaWJyaS9FbmNvZGluZy9JZGVudGl0eS1IL0Rlc2NlbmRhbnRGb250cyAxMCAwIFIvVG9Vbmljb2RlIDMyIDAgUj4+DQplbmRvYmoNCjEwIDAgb2JqDQpbIDExIDAgUl0gDQplbmRvYmoNCjExIDAgb2JqDQo8PC9CYXNlRm9udC9CQ0RGRUUrQ2FsaWJyaS9TdWJ0eXBlL0NJREZvbnRUeXBlMi9UeXBlL0ZvbnQvQ0lEVG9HSURNYXAvSWRlbnRpdHkvRFcgMTAwMC9DSURTeXN0ZW1JbmZvIDEyIDAgUi9Gb250RGVzY3JpcHRvciAxMyAwIFIvVyAzNCAwIFI+Pg0KZW5kb2JqDQoxMiAwIG9iag0KPDwvT3JkZXJpbmcoSWRlbnRpdHkpIC9SZWdpc3RyeShBZG9iZSkgL1N1cHBsZW1lbnQgMD4+DQplbmRvYmoNCjEzIDAgb2JqDQo8PC9UeXBlL0ZvbnREZXNjcmlwdG9yL0ZvbnROYW1lL0JDREZFRStDYWxpYnJpL0ZsYWdzIDMyL0l0YWxpY0FuZ2xlIDAvQXNjZW50IDc1MC9EZXNjZW50IC0yNTAvQ2FwSGVpZ2h0IDc1MC9BdmdXaWR0aCA1MjEvTWF4V2lkdGggMTc0My9Gb250V2VpZ2h0IDQwMC9YSGVpZ2h0IDI1MC9TdGVtViA1Mi9Gb250QkJveFsgLTUwMyAtMjUwIDEyNDAgNzUwXSAvRm9udEZpbGUyIDMzIDAgUj4+DQplbmRvYmoNCjE0IDAgb2JqDQo8PC9UeXBlL1hPYmplY3QvU3VidHlwZS9JbWFnZS9XaWR0aCA3ODkvSGVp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HaIlaTcCnynBA44x25qxJ4KMkU6lrbfOt0sjlcl/MbcmeOdv6dq7Gil7CA/7UxNlrscxY+Hbm28QQajts4o1iCSJGM9E24XK8DPoR9O9T3mkz/2C9hDGpea735VshAZd5bnHQfrXQUVSpxSsYyxtWUlJ9Lfht+ZXvbG31GzktbqMSQuMEH+f1pLDT7bTLOO0tIhHEg4A7+59TVmitDkCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDwG+/wCQndf9dn/9CNRCpb7/AJCd1/12f/0I1EKAH0UUUAFFFFABRRRQBAJVIB3Yz0zxS7x/eH51E1uC+7PfkUJbKhJDE5BFVoZXkSCVD0dT+NHmL13j86Y0CsDzjJz+lIbcHdlsk9Tj/PpRoF5FhH3dDkHoafUUMexcVLSZpG9tQooopDCiiigAooooAQ1G3SpDUbdKAPV/hz/yK5/6+H/kK66uR+HP/Irn/r4f+QrrqACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA8Bvv+Qndf8AXZ//AEI1EKlvv+Qndf8AXZ//AEI1EKAH0UUUAFFFFABRRRQAYHpRgelV1vrV0ZlmUquMn69PrS/bLfCHzR8+ccHt1oAnwPSjFFFABRTd1KD60roLC0UUyWWOBN8jBVzjJpgPoqJbmF5TEsgLjOR9OtILqBkjcTIVlO1CD94+g/I0ATUUVD9qg80xeau8dRQBKajbpUYvrZo2dZlKggH8en50GeJlRhIpDnC+5oA9b+HP/Irn/r4f+Qrrq5H4c/8AIrn/AK+H/kK66gAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAPAb7/kJ3X/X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CMUS3UUbBDNHHhmgXyyxbnhT6D8uvtU7XFzm4+aQSqG2xCLK8Dghsc1p0UwMeS6vJnmaAyLGquyZh+9gJgcj1LUTz38LFAXZQf8AWbOfuggcA989q2KKQGOz6g0bEu4LMU2rH9393nI4z9719aWKe4+0wRs8jxtGM5jxzg5J4/r+FaxqNulO4Hq/w5/5Fc/9fD/yFddXI/Dn/kVz/wBfD/yFddSAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK5nUtLvbO/vbuxs49RstQUC9sHcISwXbvQng5UAFTjoOa6aigDkDZanrOnRaKNMk0rR1VY52uJxJNJGP+WagE4B6Fic46CuuACqABgAYApaKdwPALxQuo3QH/PZ//QjUYqW+/wCQndf9dn/9CNRCkA+mum8AEkYOeKdRQAxYgr7sk0+iigAooooAKKZuNG407Cuh9FM3mnA5pBcWiiigYUU0t6Um40WFdD6KZuNG407BdD6KZuNG40WC6HGo26UFjTS2etKwXR6z8Of+RXP/AF8P/IV11cj8Of8AkVz/ANfD/wAhXXUDCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKZNNHbxNLK4SNRkse1PrO1WW2hFs91IyxiYEKELbzg4HH5/hWdWfJBy/MqKu7B/apzk2VyI8Z3YGceu3O7H4VbtruC7Rnt5A6qdpIHfAP8iKyf3Taw3yM7Sn5gysropXqD/d/rVzSUt44Jhaw+XD5zYO4tvxgFufp+lc1GrUlOzaa19dPQ0nGKjexoUV5Hq3h3xTc6d4qktNQu4bO5ubh3ttjec2wAx+SeyueDjrjjqa0zrPi+LVporeC7kmRpESyks8W/kiIlJPOxy5baCN3cjAxmu0xPSaK8bGpeLUuL3ULL+1bmZ7S1ilmudOMJhzI5kEa+Wd23I52twe+K6SbVfE6+F9FlupLqBppZBe3VnYtLNGg3eX+7ZMgthQTs49BngA9Aorz3w9aa5feIn1bWftiSjR41WIRKqq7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FFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB4Dff8hO6/67P/6EaiFSXxH9p3X/AF2f/wBCNRgigB9FJkUZFAC010DrjOCDkEdqXIoyKAepFsl9UP4GipciigjkQtFNjfzI1cDG4ZxkH+VOoLCiiigAooooAKKKKACiiigAooooAQ1G3SpDUbdKAPV/hz/yK5/6+H/kK66uR+HP/Irn/r4f+QrrqACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA8Bvv+Qndf8AXZ//AEI1EKlvv+Qndf8AXZ//AEI1EKAH0UUUAFFFRyuVAC/eY8Z7UCbsrklFUnkZZCvmdO7Pj+lFK5n7VFqGJYYljXO1R3p9FFM1CiiigAooooAKKKKACiiigAooooAQ1G3SpDUbdKAPV/hz/wAiuf8Ar4f+Qrrq5H4c/wDIrn/r4f8AkK66gAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAPAb7/kJ3X/XZ/wD0I1EKlvv+Qndf9dn/APQjUQoAfRRRQAVHKhbay/eU9PWpKKBNXVitlQxJRwx6/ITRVmigj2YmPr+dGPr+dLRQaCY+v50Y+v50tFACY+v50Y+v50tFACY+v50Y+v50tFACY+v50Y+v50tFACY+v50Y+v50tFADSPr+dRsOO/51KajbpQB6v8OP+RWP/Xw/8hXXVyPw5/5Fc/8AXw/8hXXUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFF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LzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgo8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiAgeG1sbnM6cGRmPSJodHRwOi8vbnMuYWRvYmUuY29tL3BkZi8xLjMvIj4KPHBkZjpQcm9kdWNlcj5NaWNyb3NvZnTCriBXb3JkIDIwMjE8L3BkZjpQcm9kdWNlcj48L3JkZjpEZXNjcmlwdGlvbj4KPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyI+CjxkYzpjcmVhdG9yPjxyZGY6U2VxPjxyZGY6bGk+QWRtaW48L3JkZjpsaT48L3JkZjpTZXE+PC9kYzpjcmVhdG9yPjwvcmRmOkRlc2NyaXB0aW9uPgo8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiAgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIj4KPHhtcDpDcmVhdG9yVG9vbD5NaWNyb3NvZnTCriBXb3JkIDIwMjE8L3htcDpDcmVhdG9yVG9vbD48eG1wOkNyZWF0ZURhdGU+MjAyNS0xMC0xNFQxNToxNzoyNCswNTozMDwveG1wOkNyZWF0ZURhdGU+PHhtcDpNb2RpZnlEYXRlPjIwMjUtMTAtMTRUMTU6MTc6MjQrMDU6MzA8L3htcDpNb2RpZnlEYXRlPjwvcmRmOkRlc2NyaXB0aW9uPgo8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiAgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iPgo8eG1wTU06RG9jdW1lbnRJRD51dWlkOjcxOUU1NkI5LTk5QUQtNDM4NS1BQURCLUNGQ0U3OEIyQTgwMDwveG1wTU06RG9jdW1lbnRJRD48eG1wTU06SW5zdGFuY2VJRD51dWlkOjcxOUU1NkI5LTk5QUQtNDM4NS1BQURCLUNGQ0U3OEIyQTgwMDwveG1wTU06SW5zdGFuY2VJRD48L3JkZjpEZXNjcmlwdGlvbj4KICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCjwvcmRmOlJERj48L3g6eG1wbWV0YT48P3hwYWNrZXQgZW5kPSJ3Ij8+DQplbmRzdHJlYW0NCmVuZG9iag0KMzcgMCBvYmoNCjw8L0Rpc3BsYXlEb2NUaXRsZSB0cnVlPj4NCmVuZG9iag0KMzggMCBvYmoNCjw8L1R5cGUvWFJlZi9TaXplIDM4L1dbIDEgNCAyXSAvUm9vdCAxIDAgUi9JbmZvIDE1IDAgUi9JRFs8Qjk1NjlFNzFBRDk5ODU0M0FBREJDRkNFNzhCMkE4MDA+PEI5NTY5RTcxQUQ5OTg1NDNBQURCQ0ZDRTc4QjJBODAwPl0gL0ZpbHRlci9GbGF0ZURlY29kZS9MZW5ndGggMTM3Pj4NCnN0cmVhbQ0KeJxjYACC//8ZgaQgAwOIWgyhboMpJl4wxfMETPF2gym+Kgi1HkJB5PjTIVQrmBJQhVD5YEowHky1MAMNBBotzsABoTghFBeE4oZQ7BAKqpIHpO8ejMcIoZggFDNQru062Oh2EZgSFgjFCqHYQHLOYCWdliCKUaoYTEnfglBfwZSGOQMDALKUE5cNCmVuZHN0cmVhbQ0KZW5kb2JqDQp4cmVmDQowIDM5DQowMDAwMDAwMDE2IDY1NTM1IGYNCjAwMDAwMDAwMTcgMDAwMDAgbg0KMDAwMDAwMDE2MyAwMDAwMCBuDQowMDAwMDAwMjE5IDAwMDAwIG4NCjAwMDAwMDA1MjUgMDAwMDAgbg0KMDAwMDAwMzMwMCAwMDAwMCBuDQowMDAwMDAzNDY3IDAwMDAwIG4NCjAwMDAwMDM3MDYgMDAwMDAgbg0KMDAwMDAwMzc1OSAwMDAwMCBuDQowMDAwMDAzODEyIDAwMDAwIG4NCjAwMDAwMDM5NDMgMDAwMDAgbg0KMDAwMDAwMzk3MyAwMDAwMCBuDQowMDAwMDA0MTMzIDAwMDAwIG4NCjAwMDAwMDQyMDcgMDAwMDAgbg0KMDAwMDAwNDQ0NyAwMDAwMCBuDQowMDAwMDMzNzk1IDAwMDAwIG4NCjAwMDAwMDAwMTcgNjU1MzUgZg0KMDAwMDAwMDAxOCA2NTUzNSBmDQowMDAwMDAwMDE5IDY1NTM1IGYNCjAwMDAwMDAwMjAgNjU1MzUgZg0KMDAwMDAwMDAyMSA2NTUzNSBmDQowMDAwMDAwMDIyIDY1NTM1IGYNCjAwMDAwMDAwMjMgNjU1MzUgZg0KMDAwMDAwMDAyNCA2NTUzNSBmDQowMDAwMDAwMDI1IDY1NTM1IGYNCjAwMDAwMDAwMjYgNjU1MzUgZg0KMDAwMDAwMDAyOSA2NTUzNSBmDQowMDAwMDM0NTE5IDAwMDAwIG4NCjAwMDAwMzQ1ODAgMDAwMDAgbg0KMDAwMDAwMDAzMCA2NTUzNSBmDQowMDAwMDAwMDMxIDY1NTM1IGYNCjAwMDAwMDAwMDAgNjU1MzUgZg0KMDAwMDAzNDYyNyAwMDAwMCBuDQowMDAwMDM1MTI5IDAwMDAwIG4NCjAwMDAwNzIzMDcgMDAwMDAgbg0KMDAwMDA3MjY2NiAwMDAwMCBuDQowMDAwMDcyNjkzIDAwMDAwIG4NCjAwMDAwNzU4MzEgMDAwMDAgbg0KMDAwMDA3NTg3NiAwMDAwMCBuDQp0cmFpbGVyDQo8PC9TaXplIDM5L1Jvb3QgMSAwIFIvSW5mbyAxNSAwIFIvSURbPEI5NTY5RTcxQUQ5OTg1NDNBQURCQ0ZDRTc4QjJBODAwPjxCOTU2OUU3MUFEOTk4NTQzQUFEQkNGQ0U3OEIyQTgwMD5dID4+DQpzdGFydHhyZWYNCjc2MjE0DQolJUVPRg0KeHJlZg0KMCAwDQp0cmFpbGVyDQo8PC9TaXplIDM5L1Jvb3QgMSAwIFIvSW5mbyAxNSAwIFIvSURbPEI5NTY5RTcxQUQ5OTg1NDNBQURCQ0ZDRTc4QjJBODAwPjxCOTU2OUU3MUFEOTk4NTQzQUFEQkNGQ0U3OEIyQTgwMD5dIC9QcmV2IDc2MjE0L1hSZWZTdG0gNzU4NzY+Pg0Kc3RhcnR4cmVmDQo3NzE1MQ0KJSVFT0Y="
//   //         // }


//   //         console.log("data",parsedData)




//   //         const fileFormat = detectFileType(parsedData);
//   //         setFileType(fileFormat);

//   //         if (fileFormat === "pdf") {

//   //           const blob = base64ToBlob(parsedData, "application/pdf");
//   //           const pdfUrl = URL.createObjectURL(blob);
//   //           setDocBuffer(pdfUrl as any);
//   //         } else if (fileFormat === "docx") {
//   //           const buffer = base64ToArrayBuffer(parsedData2);
//   //           setDocBuffer(buffer);
//   //         }

//   //         onDataFetched?.(parsedData);
//   //       } else if(fileTypes === "docx"){
//   //         // setError(response.message);


//   //         const fileFormat = detectFileType(parsedData2);
//   //         setFileType(fileFormat);



//   //           const buffer = base64ToArrayBuffer(parsedData2);
//   //           setDocBuffer(buffer);


//   //         onDataFetched?.(parsedData2);



//   //       }
//   //     }
//   //     } catch (err) {
//   //       setError(err instanceof Error ? err.message : "Unknown error");
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchDocument();
//   // }, [isOpen, session, onDataFetched]);








//   console.log("dgfg",docBuffer)

//   // Render DOCX only when needed
//   useEffect(() => {
//     if (!isOpen || !docBuffer || fileType !== "docx") return;

//     const container = document.getElementById("wordContainer");
//     if (container) {
//       container.innerHTML = ""; // clear old content
//       renderAsync(docBuffer, container).catch((err) =>
//         console.error("Error rendering Word document:", err)
//       );
//     }
//   }, [isOpen, docBuffer, fileType]);

//   const handleClose = () => {
//     if (fileType === "pdf" && docBuffer) {
//       URL.revokeObjectURL(docBuffer as any); // cleanup blob URL
//     }
//     setDocBuffer(null);
//     setFileType(null);
//     closeModal(false);
//   };

//   return (
//     <Dialog
//       open={isOpen}
//       onClose={handleClose}
//       fullWidth
//       maxWidth="lg"
//       PaperProps={{
//         sx: { width: "100%", height: "90%", display: "flex", flexDirection: "column" },
//       }}
//     >
//       <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, py: 2 }}>
//         <Typography variant="h5" fontWeight={700}>View File</Typography>
//         <Box onClick={handleClose} sx={{ cursor: "pointer", p: 0.8, borderRadius: "50%", "&:hover": { backgroundColor: "action.hover" } }}>
//           <CloseIcon sx={{ width: 28, height: 28 }} />
//         </Box>
//       </Box>

//       <Divider />



//       <DialogContent dividers>
//         {loading && <Typography>Loading document...</Typography>}
//         {error && <Typography color="error">{error}</Typography>}

//         {/* ✅ Render PDF */}
//         {!loading && !error && fileType === "pdf" && (
//           <iframe
//             src={docBuffer as any}
//             // src={""}
//             width="100%"
//             height="700px"
//             style={{ border: "none" }}
//           />
//         )}

//         {/* ✅ Render DOCX */}
//         {!loading && !error && fileType === "docx" && (
//           <div id="wordContainer" style={{ width: "100%", minHeight: "700px" }} />
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default DocumentPopup;

// // Helper: convert base64 string to ArrayBuffer
// function base64ToArrayBuffer(base64: string): ArrayBuffer {
//   const binaryString = atob(base64);
//   const len = binaryString.length;
//   const bytes = new Uint8Array(len);
//   for (let i = 0; i < len; i++) {
//     bytes[i] = binaryString.charCodeAt(i);
//   }
//   return bytes.buffer;
// }

// // Helper: convert base64 to Blob
// function base64ToBlob(base64: string, mime: string): Blob {
//   const byteChars = atob(base64);
//   const byteArrays = [];
//   for (let offset = 0; offset < byteChars.length; offset += 512) {
//     const slice = byteChars.slice(offset, offset + 512);
//     const byteNumbers = new Array(slice.length);
//     for (let i = 0; i < slice.length; i++) {
//       byteNumbers[i] = slice.charCodeAt(i);
//     }
//     const byteArray = new Uint8Array(byteNumbers);
//     byteArrays.push(byteArray);
//   }
//   return new Blob(byteArrays, { type: mime });
// }

// // Helper: detect file type from base64 or filename pattern
// function detectFileType(base64Data: string): "pdf" | "docx" {
//   if (base64Data.startsWith("JVBERi0")) return "pdf"; // %PDF in base64
//   return "docx"; // default fallback
// }






// doc preview without optimization



// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Typography,
//   Dialog,
//   Divider,
//   DialogContent,
//   TextField,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { renderAsync } from "docx-preview";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FilePath } from "@/app/actions/StudentHandbook/Docs";

// interface Documentprops {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   filepath?: string;
//   onDataFetched?: (data: any) => void;
//   fileTypes:any
//   filename:any
//   uniqueid:any
// }

// const DocumentPopup: React.FC<Documentprops> = ({ isOpen, closeModal, onDataFetched,fileTypes ,filename,uniqueid}) => {
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [docBuffer, setDocBuffer] = useState<ArrayBuffer | null>(null);
//   const [fileType, setFileType] = useState<string | null>(null); 
//   const { data: session } = useSession();


//   useEffect(() => {
//     const fetchDocument = async () => {
//       if (!isOpen || !session?.user?.token) return;

//       setLoading(true);
//       setError(null);

//       try {
//         const obj = {
//           routeKey: "profile.GetStudentHandbookfile",
//           method: "POST",
//           body: { file: uniqueid,
//            },
//           IsFormData: false,
//           IsQueryString: false,
//         };

//         const splitValue = session.user.token.split("NEXT2121ANG");
//         const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

//         const response = await FilePath(Data);
//         // console.log("dataaaaa",Data)
//         if (response.status === "success") {
//           const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);

//           console.log("data",parsedData)

//           // If backend provides fileType or file extension, use it
//           // Otherwise, detect from base64 header
//           const fileFormat = detectFileType(parsedData);
//           setFileType(fileFormat);

//           if (fileFormat === "pdf") {
//             // For PDF, create a Blob URL
//             const blob = base64ToBlob(parsedData, "application/pdf");
//             const pdfUrl = URL.createObjectURL(blob);
//             setDocBuffer(pdfUrl as any);
//           } else if (fileFormat === "docx") {
//             const buffer = base64ToArrayBuffer(parsedData);
//             setDocBuffer(buffer);
//           }

//           onDataFetched?.(parsedData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocument();
//   }, [isOpen, session, onDataFetched]);




//   // Render DOCX only when needed
//   useEffect(() => {
//     if (!isOpen || !docBuffer || fileType !== "docx") return;

//     const container = document.getElementById("wordContainer");
//     if (container) {
//       container.innerHTML = ""; // clear old content
//       renderAsync(docBuffer, container).catch((err) =>
//         console.error("Error rendering Word document:", err)
//       );
//     }
//   }, [isOpen, docBuffer, fileType]);

//   const handleClose = () => {
//     if (fileType === "pdf" && docBuffer) {
//       URL.revokeObjectURL(docBuffer as any); 
//     }
//     setDocBuffer(null);
//     setFileType(null);
//     closeModal(false);
//   };

//   return (
//     <Dialog
//       open={isOpen}
//       onClose={handleClose}
//       fullWidth
//       maxWidth="lg"
//       PaperProps={{
//         sx: { width: "100%", height: "90%", display: "flex", flexDirection: "column" },
//       }}
//     >
//       <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, py: 2 }}>
//         <Typography variant="h5" fontWeight={700}>View File</Typography>
//         <Box onClick={handleClose} sx={{ cursor: "pointer", p: 0.8, borderRadius: "50%", "&:hover": { backgroundColor: "action.hover" } }}>
//           <CloseIcon sx={{ width: 28, height: 28 }} />
//         </Box>
//       </Box>

//       <Divider />



//       <DialogContent dividers>
//         {loading && <Typography>Loading document...</Typography>}
//         {error && <Typography color="error">{error}</Typography>}

//         {/* ✅ Render PDF */}
//         {!loading && !error && fileType === "pdf" && (
//           <iframe
//             src={docBuffer as any}
//             // src={""}
//             width="100%"
//             height="700px"
//             style={{ border: "none" }}
//           />
//         )}

//         {/* ✅ Render DOCX */}
//         {!loading && !error && fileType === "docx" && (
//           <div id="wordContainer" style={{ width: "100%", minHeight: "700px" }} />
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default DocumentPopup;

// // Helper: convert base64 string to ArrayBuffer
// function base64ToArrayBuffer(base64: string): ArrayBuffer {
//   const binaryString = atob(base64);
//   const len = binaryString.length;
//   const bytes = new Uint8Array(len);
//   for (let i = 0; i < len; i++) {
//     bytes[i] = binaryString.charCodeAt(i);
//   }
//   return bytes.buffer;
// }

// // Helper: convert base64 to Blob
// function base64ToBlob(base64: string, mime: string): Blob {
//   const byteChars = atob(base64);
//   const byteArrays = [];
//   for (let offset = 0; offset < byteChars.length; offset += 512) {
//     const slice = byteChars.slice(offset, offset + 512);
//     const byteNumbers = new Array(slice.length);
//     for (let i = 0; i < slice.length; i++) {
//       byteNumbers[i] = slice.charCodeAt(i);
//     }
//     const byteArray = new Uint8Array(byteNumbers);
//     byteArrays.push(byteArray);
//   }
//   return new Blob(byteArrays, { type: mime });
// }

// // Helper: detect file type from base64 or filename pattern
// function detectFileType(base64Data: string): "pdf" | "docx" {
//   if (base64Data.startsWith("JVBERi0")) return "pdf"; 
//   return "docx"; 
// }



//  mammoth correct and properly working code



// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Typography,
//   Dialog,
//   Divider,
//   DialogContent,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import * as mammoth from "mammoth";
// import { useSession } from "next-auth/react";
// import {
//   decryptDataforResponse,
//   encryptData,
// } from "@/app/api/services/auth/Encrptdecrpt";
// import { FilePath } from "@/app/actions/StudentHandbook/Docs";

// interface Documentprops {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   filepath?: string;
//   onDataFetched?: (data: any) => void;
//   fileTypes: any;
//   filename: any;
//   uniqueid: any;
// }

// const DocumentPopup: React.FC<Documentprops> = ({
//   isOpen,
//   closeModal,
//   onDataFetched,
//   fileTypes,
//   filename,
//   uniqueid,
// }) => {
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [docBuffer, setDocBuffer] = useState<ArrayBuffer | string | null>(null);
//   const [fileType, setFileType] = useState<string | null>(null);
//   const { data: session } = useSession();
//   const hasFetchedRef = useRef(false); 





//   useEffect(() => {
//     const fetchDocument = async () => {
//       if (!isOpen || !session?.user?.token || hasFetchedRef.current) return;

//       hasFetchedRef.current = true; 
//       setLoading(true);
//       setError(null);

//       try {
//         const obj = {
//           routeKey: "profile.GetStudentHandbookfile",
//           method: "POST",
//           body: { file: uniqueid },
//           IsFormData: false,
//           IsQueryString: false,
//         };

//         const splitValue = session.user.token.split("NEXT2121ANG");
//         const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

//         const response = await FilePath(Data);

//         if (response.status === "success") {
//           const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);

//           const fileFormat = detectFileType(parsedData);
//           setFileType(fileFormat);

//           if (fileFormat === "pdf") {
//             const blob = base64ToBlob(parsedData, "application/pdf");
//             const pdfUrl = URL.createObjectURL(blob);
//             setDocBuffer(pdfUrl);
//           } else if (fileFormat === "docx") {
//             const buffer = base64ToArrayBuffer(parsedData);
//             setDocBuffer(buffer);
//           }

//           onDataFetched?.(parsedData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocument();
//   }, [isOpen, session?.user?.token, uniqueid]); 



//   const handleClose = () => {
//     if (fileType === "pdf" && typeof docBuffer === "string") {
//       URL.revokeObjectURL(docBuffer);
//     }
//     setDocBuffer(null);
//     setFileType(null);
//     hasFetchedRef.current = false; 
//     closeModal(false);
//   };



// useEffect(() => {
//   if (!isOpen || !docBuffer || fileType !== "docx") return;

//   const container = document.getElementById("wordContainer");
//   if (!container) return;

//   const arrayBuffer = docBuffer instanceof ArrayBuffer ? docBuffer : null;
//   if (!arrayBuffer) return;

//   (async () => {
//     try {
//       // @ts-ignore - mammoth type definitions are incomplete
//       const { value: html } = await mammoth.convertToHtml({
//         arrayBuffer,
//         // @ts-ignore - convertImage is valid at runtime
//         convertImage: (mammoth as any).images.inline((element: any) =>
//           element.read("base64")
//         ),
//       });

//       // ✅ Wrap and style the HTML output
//       container.innerHTML = `
//         <style>
//           body {
//             margin: 0;
//             padding: 0;
//             background-color: #fafafa;
//             font-family: 'Georgia', serif;
//             line-height: 1.6;
//           }

//           .mammoth-container {
//             width: 800px;
//             max-width: 100%;
//             margin: 0 auto;
//             background: white;
//             padding: 40px;
//             box-shadow: 0 0 8px rgba(0,0,0,0.1);
//             border-radius: 8px;
//             overflow-wrap: break-word;
//           }

//           .mammoth-container img {
//             max-width: 100%;
//             height: auto;
//             display: block;
//             margin: 12px auto;
//           }

//           /* ✅ Responsive Table Styles */
//           .mammoth-container table {
//             width: 100%;
//             border-collapse: collapse;
//             margin-bottom: 16px;
//           }

//           .mammoth-container td, 
//           .mammoth-container th {
//             border: 1px solid #ccc;
//             padding: 6px;
//             word-break: break-word;
//           }

//           /* ✅ Make tables scrollable on mobile */
//           @media (max-width: 768px) {
//             .table-responsive {
//               width: 100%;
//               overflow-x: auto;
//               -webkit-overflow-scrolling: touch;
//               display: block;
//             }

//             .table-responsive table {
//               width: 800px; /* Keep original Word width for scrolling */
//             }
//           }
//         </style>

//         <div class="mammoth-container">${html}</div>
//       `;

//       //  Wrap tables in a responsive div
//       const tables = container.querySelectorAll("table");
//       tables.forEach((table) => {
//         const wrapper = document.createElement("div");
//         wrapper.className = "table-responsive";
//         table.parentNode?.insertBefore(wrapper, table);
//         wrapper.appendChild(table);
//       });
//     } catch (err) {
//       console.error("Error rendering Word document with Mammoth:", err);
//     }
//   })();
// }, [isOpen, docBuffer, fileType]);


//   return (
//     <Dialog
//       open={isOpen}
//       onClose={handleClose}
//       fullWidth
//       maxWidth="lg"
//       PaperProps={{
//         sx: {
//           width: "100%",
//           height: "90%",
//           display: "flex",
//           flexDirection: "column",
//         },
//       }}
//     >
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           px: 2,
//           py: 2,
//         }}
//       >
//         <Typography variant="h5" fontWeight={700}>
//           View File
//         </Typography>
//         <Box
//           onClick={handleClose}
//           sx={{
//             cursor: "pointer",
//             p: 0.8,
//             borderRadius: "50%",
//             "&:hover": { backgroundColor: "action.hover" },
//           }}
//         >
//           <CloseIcon sx={{ width: 28, height: 28 }} />
//         </Box>
//       </Box>

//       <Divider />

//       <DialogContent dividers>
//         {loading && <Typography>Loading document...</Typography>}
//         {error && <Typography color="error">{error}</Typography>}

//         {!loading && !error && fileType === "pdf" && (
//           <iframe
//             src={docBuffer as any}
//             width="100%"
//             height="700px"
//             style={{ border: "none" }}
//           />
//         )}

//         {!loading && !error && fileType === "docx" && (
//           <div
//             id="wordContainer"
//             style={{
//               width: "100%",
//               minHeight: "700px",
//               padding: "20px",
//               backgroundColor: "#fafafa",
//              overflow: "hidden", 
//             }}
//           />
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default DocumentPopup;

// // Helper functions
// function base64ToArrayBuffer(base64: string): ArrayBuffer {
//   const binaryString = atob(base64);
//   const len = binaryString.length;
//   const bytes = new Uint8Array(len);
//   for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
//   return bytes.buffer;
// }

// function base64ToBlob(base64: string, mime: string): Blob {
//   const byteChars = atob(base64);
//   const byteArrays = [];
//   for (let offset = 0; offset < byteChars.length; offset += 512) {
//     const slice = byteChars.slice(offset, offset + 512);
//     const byteNumbers = new Array(slice.length);
//     for (let i = 0; i < slice.length; i++) {
//       byteNumbers[i] = slice.charCodeAt(i);
//     }
//     const byteArray = new Uint8Array(byteNumbers);
//     byteArrays.push(byteArray);
//   }
//   return new Blob(byteArrays, { type: mime });
// }

// function detectFileType(base64Data: string): "pdf" | "docx" {
//   if (base64Data.startsWith("JVBERi0")) return "pdf";
//   return "docx";
// }









"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  Dialog,
  Divider,
  DialogContent,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import * as mammoth from "mammoth";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { FilePath } from "@/app/actions/StudentHandbookActions/Docs";




interface Documentprops {
  isOpen: boolean;
  closeModal: (data?: boolean) => void;
  filepath?: string;
  onDataFetched?: (data: any) => void;
  fileTypes: any;
  filename: any;
  uniqueid: any;
}

const DocumentPopup: React.FC<Documentprops> = ({
  isOpen,
  closeModal,
  onDataFetched,
  fileTypes,
  filename,
  uniqueid,
}) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [docBuffer, setDocBuffer] = useState<ArrayBuffer | string | null>(null);
  const [fileType, setFileType] = useState<string | null>(null);
  const { data: session } = useSession();
  const hasFetchedRef = useRef(false);





  useEffect(() => {
    const fetchDocument = async () => {
      if (!isOpen || !session?.user?.token || hasFetchedRef.current) return;

      hasFetchedRef.current = true;
      setLoading(true);
      setError(null);

      try {
        const obj = {
          routeKey: "profile.GetStudentHandbookfile",
          method: "POST",
          body: { file: uniqueid },
          IsFormData: false,
          IsQueryString: false,
        };

        const splitValue = session.user.token.split("NEXT2121ANG");
        const { Data } = encryptData(JSON.stringify(obj), splitValue[1]);

        const response = await FilePath(Data);

        if (response.status === "success") {
          const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);

          const fileFormat = detectFileType(parsedData);
          setFileType(fileFormat);

          if (fileFormat === "pdf") {
            const blob = base64ToBlob(parsedData, "application/pdf");
            const pdfUrl = URL.createObjectURL(blob);
            setDocBuffer(pdfUrl);
          } else if (fileFormat === "docx") {
            const buffer = base64ToArrayBuffer(parsedData);
            setDocBuffer(buffer);
          }

          onDataFetched?.(parsedData);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [isOpen, session?.user?.token, uniqueid]);



  const handleClose = () => {
    if (fileType === "pdf" && typeof docBuffer === "string") {
      URL.revokeObjectURL(docBuffer);
    }
    setDocBuffer(null);
    setFileType(null);
    hasFetchedRef.current = false;
    closeModal(false);
  };



  useEffect(() => {
    if (!isOpen || !docBuffer || fileType !== "docx") return;

    const container = document.getElementById("wordContainer");
    if (!container) return;

    const arrayBuffer = docBuffer instanceof ArrayBuffer ? docBuffer : null;
    if (!arrayBuffer) return;

    (async () => {
      try {
        // @ts-ignore - mammoth type definitions are incomplete
        const { value: html } = await mammoth.convertToHtml({
          arrayBuffer,
          // @ts-ignore - convertImage is valid at runtime
          convertImage: (mammoth as any).images.inline((element: any) =>
            element.read("base64")
          ),
        });

        // ✅ Wrap and style the HTML output
        container.innerHTML = `
        <style>
          body {
            margin: 0;
            padding: 0;
            background-color: #fafafa;
            font-family: 'Georgia', serif;
            line-height: 1.6;
          }

          .mammoth-container {
            width: 800px;
            max-width: 100%;
            margin: 0 auto;
            background: white;
            padding: 40px;
            box-shadow: 0 0 8px rgba(0,0,0,0.1);
            border-radius: 8px;
            overflow-wrap: break-word;
          }

          .mammoth-container img {
            max-width: 100%;
            height: auto;
            display: block;
            margin: 12px auto;
          }

          /* ✅ Responsive Table Styles */
          .mammoth-container table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 16px;
          }

          .mammoth-container td, 
          .mammoth-container th {
            border: 1px solid #ccc;
            padding: 6px;
            word-break: break-word;
          }

          /* ✅ Make tables scrollable on mobile */
          @media (max-width: 768px) {
            .table-responsive {
              width: 100%;
              overflow-x: auto;
              -webkit-overflow-scrolling: touch;
              display: block;
            }

            .table-responsive table {
              width: 800px; /* Keep original Word width for scrolling */
            }
          }
        </style>

        <div class="mammoth-container">${html}</div>
      `;

        //  Wrap tables in a responsive div
        const tables = container.querySelectorAll("table");
        tables.forEach((table) => {
          const wrapper = document.createElement("div");
          wrapper.className = "table-responsive";
          table.parentNode?.insertBefore(wrapper, table);
          wrapper.appendChild(table);
        });
      } catch (err) {
        console.error("Error rendering Word document with Mammoth:", err);
      }
    })();
  }, [isOpen, docBuffer, fileType]);


  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      fullWidth
      maxWidth="lg"
      PaperProps={{
        sx: {
          width: "100%",
          height: "90%",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 2,
        }}
      >
        <Typography variant="h5" fontWeight={700}>
          View File
        </Typography>
        <Box
          onClick={handleClose}
          sx={{
            cursor: "pointer",
            p: 0.8,
            borderRadius: "50%",
            "&:hover": { backgroundColor: "action.hover" },
          }}
        >
          <CloseIcon sx={{ width: 28, height: 28 }} />
        </Box>
      </Box>

      <Divider />

      <DialogContent dividers>
        {loading && <Typography>Loading document...</Typography>}
        {error && <Typography color="error">{error}</Typography>}

        {!loading && !error && fileType === "pdf" && (
          <iframe
            src={docBuffer as any}
            width="100%"
            height="700px"
            style={{ border: "none" }}
          />



        )}

        {!loading && !error && fileType === "docx" && (
          <div
            id="wordContainer"
            style={{
              width: "100%",
              minHeight: "700px",
              padding: "20px",
              backgroundColor: "#fafafa",
              overflow: "hidden",
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DocumentPopup;

// Helper functions
function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes.buffer;
}

function base64ToBlob(base64: string, mime: string): Blob {
  const byteChars = atob(base64);
  const byteArrays = [];
  for (let offset = 0; offset < byteChars.length; offset += 512) {
    const slice = byteChars.slice(offset, offset + 512);
    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    byteArrays.push(byteArray);
  }
  return new Blob(byteArrays, { type: mime });
}

function detectFileType(base64Data: string): "pdf" | "docx" {
  if (base64Data.startsWith("JVBERi0")) return "pdf";
  return "docx";
}








