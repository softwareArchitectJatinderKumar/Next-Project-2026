



// "use client"

// import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
// import { Box, Grid } from "@mui/material";
// import Sidebar from "./Sidebar";
// import NoteList from "./Sidebar";





// const BCrumb = [
//     { to: "/dashboard", title: "Home" , icon: "ic:baseline-home"},
//     { title: "Student Handbook"},
// ];
// const StudentHandbook = () => {




//   return (

//     <Box>
//    <Breadcrumb title="Student Handbook" items={BCrumb} titleIcon="material-symbols:assignment"/>

//    <Grid  container spacing={2}>

//     <Grid size={{ lg: 12, xs: 12, md: 12 }} >
//       <NoteList/>
//         </Grid>
// {/*       
//            <Grid size={{ lg: 12, xs: 12, md: 12 }}>
//             <Tabledata/>
//         </Grid>
//           {/* <Grid size={{ lg: 12, xs: 12, md: 12 }}>
//            <Teacher/>
//         </Grid> */}
//    </Grid>

   


//     </Box>

//   )

// }
// export default StudentHandbook










// "use client";
// import { useState } from "react";
// import Box from "@mui/material/Box";
// import { Theme } from "@mui/material/styles";
// import useMediaQuery from "@mui/material/useMediaQuery";
// // import Breadcrumb from "@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
// import PageContainer from "@/app/components/container/PageContainer";
// // import NoteSidebar from "@/app/components/apps/notes/NoteSidebar";
// // import NoteContent from "@/app/components/apps/notes/NoteContent";
// import AppCard from "@/app/components/shared/AppCard";
// import HandBookSlider from "./HandBookSlider";
// import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
// import AllFile from "./AllFile";

// const BCrumb = [
//   {
//     to: "/",
//     title: "Home",
//   },
//   {
//     title: "Student Handbook",
//   },
// ];

// export default function StudentHandbook() {
//   const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(true);

//   const lgDown = useMediaQuery((theme: Theme) => theme.breakpoints.down("lg"));

//   return (
//     <PageContainer title="Student Handbook" >
//     <Breadcrumb title="Student Handbook" items={BCrumb} titleIcon="material-symbols:assignment"/>
//       <AppCard>
//         {lgDown ? (
//           <HandBookSlider
//             isMobileSidebarOpen={isMobileSidebarOpen}
//             onSidebarClose={() => setMobileSidebarOpen(false)}
//           />
//         ) : (
//           <HandBookSlider
//             isMobileSidebarOpen={true}
//             onSidebarClose={() => setMobileSidebarOpen(false)}
//           />
//         )}

//         <Box flexGrow={1}>
//           <AllFile toggleNoteSidebar={function (event: React.MouseEvent<HTMLElement>): void {
//             throw new Error("Function not implemented.");
//           } }          />
//         </Box>
//       </AppCard>
//     </PageContainer>
//   );
// }


"use client";
import { useState } from "react";
import Box from "@mui/material/Box";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import PageContainer from "@/app/components/container/PageContainer";
import AppCard from "@/app/components/shared/AppCard";
import HandBookSlider from "./HandBookSlider";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import AllFile from "./AllFile";

const BCrumb = [
  { to: "/", title: "Home",icon: "ic:baseline-home" },
  { title: "Student Handbook" },
];

export default function StudentHandbook() {
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false); // default closed
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  // const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const lgDown = useMediaQuery((theme: Theme) => theme.breakpoints.down("lg"));


  
  const handleFolderSelect = (folderName: string) => {
    setSelectedFolder(folderName);
    if (lgDown) setMobileSidebarOpen(false); // auto-close sidebar on mobile
  };

  return (
    <PageContainer title="Student Handbook">
      <Breadcrumb
        title="Student Handbook"
        items={BCrumb}
        titleIcon="material-symbols:auto-stories-outline-sharp"
      />
      <AppCard >
        {/* Sidebar */}
        {lgDown ? (
          <HandBookSlider
            isMobileSidebarOpen={isMobileSidebarOpen}
            onSidebarClose={() => setMobileSidebarOpen(false)}
            onFolderSelect={handleFolderSelect}
            selectedFolder={selectedFolder} // onFilenameSelect={selectedFile}
            onDataFetched={undefined} isLoading={undefined}          />
        ) : (
          <HandBookSlider
              isMobileSidebarOpen={true} // always open on desktop
              onSidebarClose={() => setMobileSidebarOpen(false)}
              onFolderSelect={handleFolderSelect}
              selectedFolder={selectedFolder} onDataFetched={undefined} isLoading={undefined}            
          />
        )}

        {/* Main Content */}
        <Box flexGrow={1}>
          <AllFile
            selectedFolder={selectedFolder}
            toggleNoteSidebar={() => setMobileSidebarOpen(true)}
            onFirstFolderSelect={(folderName) => setSelectedFolder(folderName)} onDataFetched={function (data: any): void {
              throw new Error("Function not implemented.");
            } } isLoading={undefined}               
           />
           
        </Box>
      </AppCard>
    </PageContainer>
  );
}

