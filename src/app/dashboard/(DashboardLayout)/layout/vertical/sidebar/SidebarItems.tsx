
// import { usePathname } from "next/navigation";
// import Box from '@mui/material/Box';
// import List from '@mui/material/List';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import { useDispatch, useSelector } from '@/store/hooks';
// import NavItem from './NavItem';
// import NavCollapse from './NavCollapse';
// import NavGroup from './NavGroup/NavGroup';
// import { AppState, menuState} from '@/store/store'
// import { toggleMobileSidebar } from '@/store/customizer/CustomizerSlice';
// interface SidebarItemsProps {
//   onCloseSidebar: () => void;  // callback to close the sidebar drawer
// }
// const SidebarItems = ({ onCloseSidebar }: SidebarItemsProps) => {
//   const  pathname  = usePathname();
//   const pathDirect = pathname;
//   const pathWithoutLastPart = pathname.slice(0, pathname.lastIndexOf('/'));
//   const customizer = useSelector((state: AppState) => state.customizer);
//   const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));
//   const hideMenu: any = lgUp ? customizer.isCollapse && !customizer.isSidebarHover : '';
 
//   const menu = useSelector((state: menuState) => state.menu); // fetch menu store in redux
  
 

//   return (
    
//     <Box sx={{ px: "20px" }}>
     
//       {/* <MenuComponent onDataFetched={handleMenuData} /> */}
//       <List sx={{ pt: 0 }} className="sidebarNav">
//         {menu.menuData.map((item:any) => {
//           // {/********SubHeader**********/}
//           if (item.subheader) {
//             return <NavGroup item={item} hideMenu={hideMenu} key={item.subheader} />;

//             // {/********If Sub Menu**********/}
//             /* eslint no-else-return: "off" */
//           } else if (item.children) {
//             return (
//               <NavCollapse
//                 menu={item}
//                 pathDirect={pathDirect}
//                 hideMenu={hideMenu}
//                 pathWithoutLastPart={pathWithoutLastPart}
//                 level={1}
//                 key={item.id}
//                 onClick={() => {
//                   onCloseSidebar(); // <-- call the drawer close callback here as well
//                 }}
//               />
//             );

//             // {/********If Sub No Menu**********/}
//           } else {
//             return (
//               <NavItem item={item} key={item.id} pathDirect={pathDirect} hideMenu={hideMenu} onClick={() => console.log()} />
//             );
//           }
//         })}
//       </List>
//     </Box>
//   );
// };
// export default SidebarItems;





import { usePathname } from "next/navigation";
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useDispatch, useSelector } from '@/store/hooks';
import NavItem from './NavItem';
import NavCollapse from './NavCollapse';
import NavGroup from './NavGroup/NavGroup';
import { AppState, menuState } from '@/store/store'
import { toggleMobileSidebar } from '@/store/customizer/CustomizerSlice';
import { Divider, Grid, Grow, IconButton, Slide, Toolbar, Typography } from "@mui/material";
import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";
interface SidebarItemsProps {
  onCloseSidebar: () => void;  // callback to close the sidebar drawer
}









const SidebarItems = ({ onCloseSidebar }: SidebarItemsProps) => {
  const pathname = usePathname();
  const pathDirect = pathname;
  const pathWithoutLastPart = pathname.slice(0, pathname.lastIndexOf("/"));
  const customizer = useSelector((state: AppState) => state.customizer);
  const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up("lg"));
  const hideMenu: any = lgUp
    ? customizer.isCollapse && !customizer.isSidebarHover
    : "";

  const menu = useSelector((state: menuState) => state.menu);

  const [openCard, setOpenCard] = useState(false);
  const [activeMenu, setActiveMenu] = useState<any | null>(null);
  const [menuStack, setMenuStack] = useState<any[]>([]);
  const [showMainMenu, setShowMainMenu] = useState(true);

  const [slideDirection, setSlideDirection] = useState<"left" | "right">(
    "left"
  );

  const menuRef = useRef<HTMLDivElement | null>(null);

  // OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenCard(false);
        setActiveMenu(null);
        setMenuStack([]);
        setShowMainMenu(true);
      }
    };

    if (openCard) document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, [openCard]);

  // MAIN MENU CLICK
  const handleMenuClick = (menu: any) => {
    setSlideDirection("left");
    setShowMainMenu(false); // MAIN MENU SLIDES OUT

    setActiveMenu(menu);
    setMenuStack([menu]);
    setOpenCard(true);
  };

  // SUBMENU CLICK (infinite nesting)
  const handleSubmenuClick = (submenu: any) => {
    if (submenu.children) {
      setSlideDirection("left");
      setMenuStack((prev) => [...prev, submenu]);
    } else if (submenu.href) {
      window.open(submenu.href, submenu.target || "_self");
    }
  };

  // BACK BUTTON
  const handleBack = () => {
    if (menuStack.length > 1) {
      // back inside submenu
      setSlideDirection("right");

      const newStack = [...menuStack];
      newStack.pop();
      setMenuStack(newStack);
    } else {
      // return to MAIN MENU
      setSlideDirection("right");
      setShowMainMenu(true);
      setOpenCard(false);
      setActiveMenu(null);
      setMenuStack([]);
    }
  };

  const currentMenu = menuStack[menuStack.length - 1];
  const slideKey = menuStack.map((m) => m.id).join("-");

  return (
    <>
      <Box ref={menuRef}>
        {/* ---------------- MAIN MENU (NOW SLIDES) ---------------- */}
        <Slide
          in={showMainMenu}
          direction={slideDirection}
          timeout={400}
          mountOnEnter
          unmountOnExit
        >
          <Toolbar
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 0,
              width: "100%",
            }}
          >
          {menu.menuData.map((data:any) => (
              <Box
                key={data.id}
                onClick={() => handleMenuClick(data)}
                sx={{
                  borderRadius: 1,
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: 2.5,
                  width: "100%",
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "primary.light" },
                }}
              >
                <Box sx={{display:"flex",alignItems:"center",gap:1}}>
                <Icon icon="icon-park-outline:dot" style={{ fontSize: "12px" }} />
                <Typography sx={{ fontWeight: 500,fontSize:"16px" }}>{data.title}</Typography>
                </Box>
                <Icon icon="uiw:right" style={{ fontSize: "15px" }} />
              </Box>
            ))}
          </Toolbar>
        </Slide>

        {/* ---------------- SUBMENU CARD ---------------- */}
        {openCard && (
  <Box
    sx={{
      position: "absolute",
      top: 50,
      left: 0,
      width: "100%",
      height: "100%",
      // background: "white",
      zIndex: 20,
    }}
  >
    {/* TOP BAR */}
    {menuStack.length > 0 && (
      <Box sx={{ display: "flex", alignItems: "center", m: 1, gap: 1, }}>
        <IconButton onClick={handleBack} size="small">
          <Icon icon="eva:arrow-back-fill" style={{ fontSize: "25px" }} />
        </IconButton>

        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {currentMenu?.title}
        </Typography>
      </Box>
    )}

    {/* SLIDING SUBMENU */}
    <Box sx={{ overflow: "hidden", p: 1 }}>
      <Slide
        key={slideKey}
        in={openCard}
        direction={slideDirection}
        timeout={500}
        mountOnEnter
        unmountOnExit
      >
        <Box>
          <Grid container spacing={0}>
            {currentMenu?.children?.map((item: any) => (
              <Grid key={item.id} size={{xs:12,sm:12,md:12,lg:3}}>
                <Box
                  onClick={() => handleSubmenuClick(item)}
                  sx={{
                    borderRadius: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    p: 1.2,
                    cursor: "pointer",
                    "&:hover": { backgroundColor: "primary.light" },
                  }}
                >
                          <Box sx={{display:"flex",alignItems:"center",gap:1}}>
                <Icon icon="icon-park-outline:dot" style={{ fontSize: "12px" }} />
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, m: 1 }}
                  >
                    {item.title}
                  </Typography>
                  </Box>

                  {item.children ? (
                    <Icon icon="uiw:right" style={{ fontSize: "15px" }} />
                  ) : (
                    <Icon icon="" style={{ fontSize: "15px" }} />
                  )}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Slide>
    </Box>
  </Box>
)}

      </Box>
    </>
  );
};

export default SidebarItems;

