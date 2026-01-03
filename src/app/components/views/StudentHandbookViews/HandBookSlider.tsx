// import React from 'react';
// import Drawer from '@mui/material/Drawer';
// import { Theme } from '@mui/material/styles';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import { Box, TextField, Typography } from '@mui/material';
// // import NoteList from './NoteList';

// const drawerWidth = 260;

// interface NoteType {
//   isMobileSidebarOpen: boolean;
//   onSidebarClose: (event: React.MouseEvent<HTMLElement>) => void;
// }

// const HandBookSlider = ({ isMobileSidebarOpen, onSidebarClose }: NoteType) => {
//   const lgUp = useMediaQuery((theme: Theme) => theme.breakpoints.up('lg'));

//   return (
//     <Drawer
//       sx={{
//         width: drawerWidth,
//         flexShrink: 0,
//         zIndex: lgUp ? 0 : 1,
//         [`& .MuiDrawer-paper`]: { position: 'relative' },
//       }}
//       open={isMobileSidebarOpen}
//       onClose={onSidebarClose}
//       variant={lgUp ? 'persistent' : 'temporary'}
//     >

//        <Box p={3} px={2}>
//       <TextField
//         id="search"
//         // value={searchTerm}
//         placeholder="Search Notes"
//         size="small"
//         type="search"
//         variant="outlined"
//         fullWidth
//         // onChange={(e) => dispatch(SearchNotes(e.target.value))}
//         slotProps={{
//           htmlInput: { "aria-label": "Search Notes" }
//         }}
//       />
//       <Typography variant="h6" mb={0} mt={4} pl={1}>
//         All Folders
//       </Typography>
//     </Box>


//     <Box>
//         <Typography>Folder 1</Typography>
//     </Box>
//       {/* <NoteList /> */}
//     </Drawer>
//   );
// };

// export default HandBookSlider;





// import React from "react";
// import Drawer from "@mui/material/Drawer";
// import { Theme } from "@mui/material/styles";
// import useMediaQuery from "@mui/material/useMediaQuery";
// import {
//   Box,
//   TextField,
//   Typography,
//   List,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Divider,
// } from "@mui/material";
// import FolderIcon from "@mui/icons-material/Folder";
// import { Icon } from "@iconify/react";
// import { Height } from "@mui/icons-material";

// const drawerWidth = 260;

// interface NoteType {
//   isMobileSidebarOpen: boolean;
//   onSidebarClose: (event: React.MouseEvent<HTMLElement>) => void;
//     onFolderSelect: (folderName: string) => void;
//   selectedFolder: string | null;
// }

// const HandBookSlider = ({
//   isMobileSidebarOpen,
//   onSidebarClose,
//    onFolderSelect,
//   selectedFolder
// }: NoteType) => {
//   const lgUp = useMediaQuery((theme: Theme) => theme.breakpoints.up("lg"));

//   const folders = [
//     { name: "Folder 1", },
//     { name: "Folder 2", },

//   ];



//   return (
//     <Drawer
//       sx={{
//         width: drawerWidth,
//         flexShrink: 0,
//         zIndex: lgUp ? 0 : 1,
//         [`& .MuiDrawer-paper`]: { position: "relative", width: drawerWidth },
//       }}
//       open={isMobileSidebarOpen}
//       onClose={onSidebarClose}
//       variant={lgUp ? "persistent" : "temporary"}
//     >
//       {/* Search */}
//       <Box p={3} px={2}>
//         <TextField
//           id="search"
//           placeholder="Search Folder's"
//           size="small"
//           type="search"
//           variant="outlined"
//           fullWidth
//           slotProps={{
//             htmlInput: { "aria-label": "Search Notes" },
//           }}
//         />
//         <Typography variant="h6" mt={4} pl={1}>
//           All Folders
//         </Typography>
//       </Box>

//       <Divider />

//       {/* Folder List */}
//       <List>
//         {folders.map((folder, index) => (
//           <ListItemButton
//             key={index}
//             onClick={() => onFolderSelect(folder.name)}
//             sx={{
//               borderRadius: 2,
//               mx: 1,
//               my: 0.5,
//               // "&:hover": {
//               //   // backgroundColor: "#eceff1",
//               // },
//             }}
//           >
//             <ListItemIcon>
//               <Icon
//                 icon="lsicon:folder-outline"
//                 style={{
//                   color: "#78909c",
//                   fontSize: "22px",
//                   marginRight: "8px",
//                   verticalAlign: "middle",
//                 }}
//               />
//             </ListItemIcon>

//             <ListItemText
//               primary={folder.name}
//               primaryTypographyProps={{
//                 fontWeight: 500,
//               }}
//             />
//           </ListItemButton>
//         ))}
//       </List>
//     </Drawer>
//   );
// };

// export default HandBookSlider;


// import React, { useEffect, useRef, useState } from "react";
// import Drawer from "@mui/material/Drawer";
// import { Theme } from "@mui/material/styles";
// import useMediaQuery from "@mui/material/useMediaQuery";
// import {
//   Box,
//   TextField,
//   Typography,
//   List,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   Skeleton,
//   Grid,
//   Card,
//   CardContent,
// } from "@mui/material";
// import { Icon } from "@iconify/react";
// import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { FileData } from "@/app/actions/StudentHandbook/Files";

// const drawerWidth = 260;

// interface NoteType {
//   isMobileSidebarOpen: boolean;
//   onSidebarClose: (event: React.MouseEvent<HTMLElement>) => void;
//   onFolderSelect: (folderName: string) => void;
//   // onFilenameSelect: (fileName: string) => void;
//   selectedFolder: string | null;
//   onDataFetched: any
//   isLoading: any
// }

// const HandBookSlider = ({
//   isLoading,
//   isMobileSidebarOpen,
//   onSidebarClose,
//   onFolderSelect,
//   selectedFolder,
//   onDataFetched

// }: NoteType) => {
//   const lgUp = useMediaQuery((theme: Theme) => theme.breakpoints.up("lg"));





//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();
//   // const [rows, setRows] = useState<{}>({});
//   const [fILESName, setfILESName] = useState([]);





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



//           setfILESName(parsedData);
//           // console.log("saloniiii", parsedData)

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





// if (loading || isLoading) {
//   // Define how many skeleton items you want to show
//   const skeletonCount = fILESName?.length || 3;

//   return (
//     <Drawer
//       sx={{
//         width: drawerWidth,
//         flexShrink: 0,
//         zIndex: lgUp ? 0 : 1,
//         [`& .MuiDrawer-paper`]: {
//           position: "relative",
//           width: drawerWidth,
//         },
//       }}
//       open={isMobileSidebarOpen}
//       onClose={onSidebarClose}
//       variant={lgUp ? "persistent" : "temporary"}
//     >
//       <Box p={3} px={2}>
//         <Skeleton variant="text" width={200} height={40} />
//         <Skeleton variant="text" width={100} height={40} />
//       </Box>

//       <Divider />

//       <List>
//         {/* Map Skeleton placeholders */}
//         {[...Array(skeletonCount)].map((_, index) => (
          
//           <ListItemButton
//             key={index}
//             sx={{
//               borderRadius: 1,
//               mx: 1,
//               my: 0.5,
//             }}
//           >
//             <Skeleton variant="circular" width={30} height={30} />
//             <Box sx={{ ml: "30px" }}>
//               <Skeleton variant="text" width={100} height={30} />
//               <Skeleton variant="text" width={100} height={18} />
//             </Box>
//           </ListItemButton>
        
//         ))}
//       </List>
//     </Drawer>
//   );
// }



//   return (
//     <Drawer
//       sx={{
//         width: drawerWidth,
//         flexShrink: 0,
//         zIndex: lgUp ? 0 : 1,
//         [`& .MuiDrawer-paper`]: {
//           position: "relative",
//           width: drawerWidth,
//         },
//       }}
//       open={isMobileSidebarOpen}
//       onClose={onSidebarClose}
//       variant={lgUp ? "persistent" : "temporary"}
//     >
//       {/* Search */}
//       <Box p={3} px={2}>
//         <TextField
//           id="search"
//           placeholder="Search Folder's"
//           size="small"
//           type="search"
//           variant="outlined"
//           fullWidth
//           slotProps={{
//             htmlInput: { "aria-label": "Search Notes" },
//           }}
//         />
//         <Typography variant="h6" mt={4} pl={1}>
//           All Folders
//         </Typography>
//       </Box>

//       <Divider />
//       <Scrollbar sx={{ height: { xs: "300px", md: "500px" } }}>
//         {/* Folder List */}
//         <List>
//           {fILESName?.map((folder: any, index: any) => {
//             const isSelected = selectedFolder === folder.folderName;
//             return (
//               <ListItemButton
//                 key={index}
//                 onClick={() => onFolderSelect(folder.folderName)}
//                 sx={{
//                   borderRadius: 1,
//                   mx: 1,
//                   my: 0.5,
//                   backgroundColor: isSelected ? "#e3f2fd" : "transparent",
//                   "&:hover": {
//                     // backgroundColor: "#f1f5f9",
//                   },
//                 }}
//               >
//                 <ListItemIcon>
//                   <Icon
//                     icon="lsicon:folder-outline"
//                     style={{
//                       color: isSelected ? "#1976d2" : "#78909c",
//                       fontSize: "28px",
//                       marginRight: "8px",
//                       verticalAlign: "middle",
//                     }}
//                   />
//                 </ListItemIcon>

//                 {/* <ListItemText
//                 primary={folder.name}
//                 primaryTypographyProps={{
//                   fontWeight: isSelected ? 600 : 500,
//                   color: isSelected ? "#1976d2" : "inherit",
//                 }}
//               /> */}

//                 <ListItemText
//                   primary={folder.folderName}
//                   secondary={folder.folderDescription}
//                   primaryTypographyProps={{
//                     fontWeight: isSelected ? 600 : 500,
//                     color: isSelected ? "#1976d2" : "inherit",
//                   }}
//                   secondaryTypographyProps={{
//                     fontSize: "0.8rem",
//                     color: "gray",
//                     mt: "2px",
//                   }}
//                 />

//               </ListItemButton>
//             );
//           })}
//         </List>
//       </Scrollbar>
//     </Drawer>
//   );
// };

// export default HandBookSlider;



"use client";
import React, { useEffect, useRef, useState } from "react";
import Drawer from "@mui/material/Drawer";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  Box,
  TextField,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Skeleton,
} from "@mui/material";
import { Icon } from "@iconify/react";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { FileData } from "@/app/actions/StudentHandbookActions/Files";

const drawerWidth = 260;

interface NoteType {
  isMobileSidebarOpen: boolean;
  onSidebarClose: (event: React.MouseEvent<HTMLElement>) => void;
  onFolderSelect: (folderName: string) => void;
  selectedFolder: string | null;
  onDataFetched: any;
  isLoading: any;
}

const HandBookSlider = ({
  isLoading,
  isMobileSidebarOpen,
  onSidebarClose,
  onFolderSelect,
  selectedFolder,
  onDataFetched,
}: NoteType) => {
  const lgUp = useMediaQuery((theme: Theme) => theme.breakpoints.up("lg"));

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filesName, setFilesName] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  //  const [expandedFolder, setExpandedFolder] = useState<string | null>(null);
  const isDataFetched = useRef(false);
  const { data: session } = useSession();

  // 🔹 Fetch folder data once
  useEffect(() => {
    const fetchPlacementData = async () => {
      if (isDataFetched.current) return;
      if (!session?.user?.token) {
        throw new Error("Session or token is missing");
      }

      try {
        const obj = {
          routeKey: "profile.GetStudentHandbook",
          method: "POST",
          body: {},
          IsFormData: false,
          IsQueryString: false,
        };

        const splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(obj);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        setLoading(true);

        const response = await FileData(Data);

        if (response.status === "success") {
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);
          setFilesName(parsedData);
          onDataFetched(parsedData);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
        console.log(err);
      } finally {
        setLoading(false);
        isDataFetched.current = true;
      }
    };

    fetchPlacementData();
  }, [onDataFetched, session]);

  // 🔹 Filter folders based on search term
  const filteredFolders = filesName.filter((folder) =>
    folder.folderName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔹 Loading Skeleton
  if (loading || isLoading) {
    const skeletonCount = filesName?.length || 4;

    return (
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          zIndex: lgUp ? 0 : 1,
          [`& .MuiDrawer-paper`]: {
            position: "relative",
            width: drawerWidth,
          },
        }}
        open={isMobileSidebarOpen}
        onClose={onSidebarClose}
        variant={lgUp ? "persistent" : "temporary"}
      >
        <Box p={3} px={2}>
          <Skeleton variant="text" width={200} height={40} />
          <Skeleton variant="text" width={100} height={40} />
        </Box>
        <Divider />
        <List>
          {[...Array(skeletonCount)].map((_, index) => (
            <ListItemButton key={index} sx={{ borderRadius: 1, mx: 1, my: 0.5 }}>
              <Skeleton variant="circular" width={30} height={30} />
              <Box sx={{ ml: "30px" }}>
                <Skeleton variant="text" width={100} height={30} />
                <Skeleton variant="text" width={100} height={18} />
              </Box>
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    );
  }

  // 🔹 Main Drawer
  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        zIndex: lgUp ? 0 : 1,
        [`& .MuiDrawer-paper`]: {
          position: "relative",
          width: drawerWidth,
        },
      }}
      open={isMobileSidebarOpen}
      onClose={onSidebarClose}
      variant={lgUp ? "persistent" : "temporary"}
    >
      <Box p={3} px={2}>
        {/*  Search Box */}
        <TextField
          id="search"
          placeholder="Search Folders..."
          size="small"
          type="search"
          variant="outlined"
          fullWidth
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          inputProps={{
            "aria-label": "Search Folders",
          }}
        />
        <Typography variant="h6" mt={4} pl={1}>
          All Folders
        </Typography>
      </Box>

      <Divider />

      <Scrollbar sx={{ height: { xs: "300px", md: "500px" } }}>
      
        <List>
          {filteredFolders.length > 0 ? (
            filteredFolders.map((folder, index) => {
              const isSelected = selectedFolder === folder.folderName;
         
              return (
                <ListItemButton
                  key={index}
                  onClick={() => onFolderSelect(folder.folderName)}
                 
                  
                  sx={{
                    borderRadius: 1,
                    mx: 1,
                    my: 0.5,
                    backgroundColor: isSelected ? "#e3f2fd" : "transparent",
                  }}
                >
                  <ListItemIcon>
                    <Icon
                      icon="lsicon:folder-outline"
                      style={{
                        color: isSelected ? "#1976d2" : "#78909c",
                        fontSize: "28px",
                        marginRight: "8px",
                      }}
                    />
                  </ListItemIcon>

                  <ListItemText
                   primary={`${index + 1}. ${folder.folderName}`}
                    // primary={folder.folderName}
                    secondary={folder.folderDescription}
                    primaryTypographyProps={{
                      fontWeight: isSelected ? 600 : 500,
                      color: isSelected ? "#1976d2" : "inherit",
                    }}
                    secondaryTypographyProps={{
                      fontSize: "0.8rem",
                      color: "gray",
                      mt: "2px",
                    }}
                  />
                </ListItemButton>
              );
            })
          ) : (
            <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2 }}>
              No folders found
            </Typography>
          )}
        </List>
       
      </Scrollbar>
    </Drawer>
  );
};

export default HandBookSlider;

