
// import { usePathname } from "next/navigation";
// import Box from '@mui/material/Box';
// import List from '@mui/material/List';
// import { Theme } from '@mui/material/styles';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import { useSelector } from '@/store/hooks';
// import NavItem from '../NavItem';
// import NavCollapse from '../NavCollapse';
// import { AppState, menuState } from '@/store/store';
// import { useState } from 'react';
// import { IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
// import { IconMenu2 } from "@tabler/icons-react";
// import { useRouter } from 'next/navigation'; // Updated import

// interface ParentComponentProps {
//   onDataFetched?: (data: any) => void;
// }

// const NavListing = ({ onDataFetched, ...rest }: ParentComponentProps) => {
//   const pathname = usePathname();
//   const pathDirect = pathname;
//   const pathWithoutLastPart = pathname.slice(0, pathname.lastIndexOf('/'));
//   const customizer = useSelector((state: AppState) => state.customizer);
//   const lgUp = useMediaQuery((theme: Theme) => theme.breakpoints.up('lg'));
//   const hideMenu = lgUp ? customizer.isCollapse && !customizer.isSidebarHover : '';
//    const menu = useSelector((state: menuState) => state.menu); 


//   const handleItemClick = (href: string) => {
//     const baseUrl = 'https://ums.lpu.in/';
//     const fullUrl = `${baseUrl}${href}`;
//     const router = useRouter();
//     router.push(fullUrl);
//   };




//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

//   const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
//     setAnchorEl(event.currentTarget);
//   };


//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };


//   const importantlink = [
//     { label: 'Hostel Booking', link: '/dashboard/hostel/hosteldashboard' },
//     { label: 'Apply for Edu-Revolution', link: '/revolution' },
//     { label: 'RMS', link: '/RMS' },
//     { label: 'Fee Dashboard', link: '/feedashboard' },
//     { label: 'Issued Books', link: '/issuedbooks' },
//     { label: 'Academic Calendar', link: '/academiccalendar' },
//     { label: 'Emergency Number', link: '/emergencynumber' },
//     { label: 'Certificate Request', link: '/dashboard/bonafidecerificates' },
//     { label: 'Part-time job Application', link: '/parttimejobapplication' }
//   ];

//   const router = useRouter();

//   return (
//     <Box >

//       <List sx={{ p: 0, display: 'flex', justifyContent: "space-between", gap: '2px', zIndex: '100', marginLeft: "6.5%" }}>

//         <Box id="NAVBAR" sx={{ display: "flex", gap: "2px" }}>

//           {menu.menuData.map((category: any) => {
//             if (category.children && category.children.length > 0) {
//               return (
//                 <NavCollapse
//                   menu={category}
//                   pathDirect={pathDirect}
//                   hideMenu={hideMenu}
//                   pathWithoutLastPart={pathWithoutLastPart}
//                   level={1}
//                   key={category.id} onClick={undefined} />
//               );
//             } else {
//               return (
//                 <NavItem
//                   item={category}
//                   key={category.id}
//                   pathDirect={pathDirect}
//                   hideMenu={hideMenu}
//                   onClick={() => handleItemClick(category.href)}
//                 />
//               );
//             }
//           })}
//         </Box>



//       </List>

//     </Box>
//   );
// };

// export default NavListing;

"use client";
import AutoModeIcon from '@mui/icons-material/AutoMode';
import React, { useEffect, useRef, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Collapse,
  Box,
  Divider,
  Grid,
  Card,
  CardMedia,
  CardContent,
  List,
  ListItemButton,
  ListItemText,
  Button,
  Grow,
  Slide,
  TextField,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
// import SearchIcon from "@mui/icons-material/Search";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "@/store/hooks";
import { menuState } from "@/store/store";
import SearchIcon from "@mui/icons-material/Search";
import { InputAdornment } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Link from "next/link";
import { useRouter } from "next/navigation";


interface MenuType {
  id: string;
  title: string;
  href?: string;
  target?: string;
  children?: MenuType[];
}

export default function ExpandableCardMenu() {
  const router = useRouter(); // Initialize router
  const [openCard, setOpenCard] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuType | null>(null);
  const [menuStack, setMenuStack] = useState<MenuType[]>([]);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("left");
  const [search, setSearch] = useState("");

  const menu = useSelector((state: menuState) => state.menu);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // ----------------------------------------------------------
  // CLICK OUTSIDE TO CLOSE
  // ----------------------------------------------------------
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setOpenCard(false);
        setActiveMenu(null);
        setMenuStack([]);
        setSearch("");
      }
    };

    if (openCard) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openCard]);

  // ----------------------------------------------------------
  // MAIN MENU CLICK
  // ----------------------------------------------------------
  const handleMenuClick = (menuItem: MenuType) => {
    if (activeMenu?.id === menuItem.id) {
      setOpenCard(false);
      setActiveMenu(null);
      setMenuStack([]);
    } else {
      setActiveMenu(menuItem);
      setMenuStack([menuItem]);
      setSlideDirection("left");
      setOpenCard(true);
      setSearch(""); // clear search
    }
  };

  // ----------------------------------------------------------
  // SUB MENU CLICK
  // ----------------------------------------------------------
  const handleSubmenuClick = (submenu: MenuType) => {
  if (submenu.children) {
    setSlideDirection("left");
    setMenuStack((prev) => [...prev, submenu]);
    setSearch(""); 
  } 
  // Optimized check: Use a unique ID or lowercase title comparison
  else if (submenu.title.toLowerCase() === "semester exchange registration") {
    setOpenCard(false); 
    // IMPORTANT: Ensure your folder names match this case exactly
    router.push("/dashboard/semesterExchange/RegisterPage"); 
  } 
  else if (submenu.href) {
    // Standard internal routing vs external links
    if (submenu.href.startsWith('/')) {
        router.push(submenu.href);
        setOpenCard(false);
    } else {
        window.open(submenu.href, submenu.target || "_self");
    }
  }
};
  const handleSubmenuClicks = (submenu: MenuType) => {
    if (submenu.children) {
      setSlideDirection("left");
      setMenuStack((prev) => [...prev, submenu]);
      setSearch(""); 
    } 
    // ADD THIS LOGIC HERE
    else if (submenu.title === "Semester Exchange Registration") {
      setOpenCard(false); // Close the menu card
      router.push("/dashboard/SemesterExchange/RegisterPage"); // Navigate to your internal page
    } 
    // Default behavior for other links
    else if (submenu.href) {
      window.open(submenu.href, submenu.target || "_self");
    }
  };
  // const handleSubmenuClick = (submenu: MenuType) => {
  //   if (submenu.children) {
  //     setSlideDirection("left");
  //     setMenuStack((prev) => [...prev, submenu]);
  //     setSearch(""); // clear search when navigating
  //   } else if (submenu.href) {
  //     window.open(submenu.href, submenu.target || "_self");
  //   }
  // };

  // ----------------------------------------------------------
  // BACK BUTTON
  // ----------------------------------------------------------
  const handleBack = () => {
    if (menuStack.length > 1) {
      setSlideDirection("right");
      const newStack = [...menuStack];
      newStack.pop();
      setMenuStack(newStack);
      setSearch("");
    } else {
      setOpenCard(false);
      setActiveMenu(null);
      setMenuStack([]);
      setSearch("");
    }
  };

  const currentMenu = menuStack[menuStack.length - 1];
  const slideKey = menuStack.map((m) => m.id).join("-");

  // ----------------------------------------------------------
  // ?? FILTER SEARCH (Third Level)
  // ----------------------------------------------------------
  const filterRoutes = (menus: MenuType[], text: string) => {
    if (!text) return [];



    return menus
      .flatMap((lvl1) =>
        lvl1.children?.flatMap((lvl2) =>
          lvl2.children?.filter(
            (lvl3) =>
              lvl3.title.toLowerCase().includes(text.toLowerCase()) &&
              lvl3.href
          ) || []
        ) || []
      );
  };

  const searchResults = filterRoutes(menu.menuData, search);

  // ----------------------------------------------------------
  // RENDERING START
  // ----------------------------------------------------------
  return (
    <Box display={"flex"}>
      {/* ---------------- TOP MAIN MENU ---------------- */}
      <Box ref={cardRef} id="NAVBAR">
        <Toolbar sx={{ ml: 13, display: "flex", gap: 0 }}>
          {menu.menuData.map((item: MenuType) => (
            <Box
              key={item.id}
              onClick={() => handleMenuClick(item)}
              sx={{
                p: 1.5,
                borderRadius: 1,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 1,
                "&:hover": { backgroundColor: "primary.light" },
              }}
            >
              <Typography sx={{ fontWeight: 500 }}>{item.title}</Typography>
              <Icon icon="formkit:down" fontSize={8} />
            </Box>
          ))}
        </Toolbar>

        {/* ---------------- DROPDOWN CARD ---------------- */}
        <Grow in={openCard} timeout={450} unmountOnExit>
          <Card
            sx={{
              position: "absolute",
              left: 0,
              width: "100%",
              p: 1,
              // bgcolor: "#fff",
              zIndex: 999,
            }}
          >
            <Divider />

            {/* -------- TITLE + BACK + SEARCH -------- */}
            {currentMenu && (
              <Box
                sx={{
                  mt: 2,
                  // ml: 20,
                  // mr: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, ml: 20, }}>
                  {menuStack.length > 1 && (
                    <ArrowBackIcon
                      onClick={handleBack}
                      sx={{ cursor: "pointer" }}
                    />
                  )}

                  <Typography variant="h6">{currentMenu.title}</Typography>
                </Box>


                <Box sx={{ mr: 20 }}>
                  <TextField
                    size="small"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{ width: 250 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Box>
              </Box>
            )}

            {/* -------- CONTENT (Search OR Normal Menu) -------- */}
            <Box sx={{ p: 2, ml: 10, mr: 10 }}>
              <Slide
                key={slideKey}
                in={openCard}
                direction={slideDirection}
                timeout={800}
                mountOnEnter
                unmountOnExit
              >
                <Box>
                  <Grid container spacing={0}>
                    {/* If searching ? show results */}
                    {search
                      ? searchResults.map((item) => (
                        <Grid key={item.id} size={{ xs: 12, sm: 6, md: 3 }} >
                          <Box
                            onClick={() => window.open(item.href, "_self")}
                            sx={{
                              p: 1.2,
                              ml: 7,
                              mr: 7,
                              borderRadius: 1,
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              "&:hover": { background: "primary.light" },
                            }}
                          >
                            {/* <Icon icon="bi:dot" fontSize={25} /> */}
                            <Typography>{item.title}</Typography>
                          </Box>
                        </Grid>
                      ))
                      : currentMenu?.children?.map((item) => (
                        <Grid key={item.id} size={{ xs: 12, sm: 6, md: 3 }}>
                          <Box
                            onClick={() => handleSubmenuClick(item)}
                            sx={{
                              p: 1.2,
                              // ml: 7,
                              // mr:7,
                              // border:"1px solid black",
                              borderRadius: 1,
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              "&:hover": { backgroundColor: "primary.light" },
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                ml: 7,
                                mr: 7,
                              }}
                            >
                              {/* <Box>
                                <Icon icon="bi:dot" fontSize={25} />
                                </Box> */}
                              <Typography>{item.title}</Typography>
                            </Box>

                            {item.children ? (
                              <Icon icon="uiw:right" fontSize={15} />
                            ) : (
                              <span style={{ width: 15 }} />
                            )}
                          </Box>
                        </Grid>
                      ))}
                  </Grid>
                </Box>
              </Slide>
            </Box>
          </Card>
        </Grow>
      </Box>

      <Box
        sx={{
          width: '50%',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'flex-start',
          p: 0,
          mt: 3,
          mr: 25,
          position: 'absolute',
          right: 5,
        }}
      >
        <Tooltip title="Old Ums"><Link href="https://ums.lpu.in/lpuums/StudentDashboard.aspx" style={{ textDecoration: 'none', color: 'inherit' }}><Box sx={{ display: "flex", gap: 1 }}><AutoModeIcon /><Typography variant="body2" marginTop={1} >Old Ums</Typography></Box></Link></Tooltip>
      </Box>
    </Box>
  );
} 