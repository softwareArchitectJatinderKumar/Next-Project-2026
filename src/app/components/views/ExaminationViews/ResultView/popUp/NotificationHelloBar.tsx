// "use client";

// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Typography,
//   IconButton,
//   Chip,
//   Fade,
//   Tooltip,
//   Badge,
//   Collapse,
//   Paper,
//   Slide,
//   Grow,
// } from "@mui/material";
// import {
//   ExpandMore as ExpandMoreIcon,
//   ExpandLess as ExpandLessIcon,
//   NotificationsActive as NotificationsIcon,
//   Schedule as ScheduleIcon,
//   Assignment as AssignmentIcon,
//   Grade as GradeIcon,
//   Announcement as AnnouncementIcon,
//   Info as InfoIcon,
//   NavigateBefore as NavigateBeforeIcon,
//   NavigateNext as NavigateNextIcon,
//   FiberManualRecord as DotIcon,
// } from "@mui/icons-material";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// interface Notification {
//   id: number;
//   message: string;
//   url: string;
//   date: string;
//   type: "exam" | "assignment" | "announcement" | "grade" | "info";
//   priority: "high" | "medium" | "low";
//   read?: boolean;
// }

// interface NotificationBarProps {
//   notifications?: Notification[];
// }

// const NotificationHelloBar: React.FC<NotificationBarProps> = ({
//   notifications = [],
// }) => {
//   const [expanded, setExpanded] = useState(false);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isVisible, setIsVisible] = useState(true);
//   const [slideDirection, setSlideDirection] = useState<"left" | "right">(
//     "left"
//   );

//   const router = useRouter();
//   const [mounted, setMounted] = useState(false);

//   const handleClick = (url: string) => {
//     if (router) router.push(url);
//   };

//   // Auto-rotation effect for notifications
//   useEffect(() => {
//     if (notifications.length > 1 && !expanded) {
//       const interval = setInterval(() => {
//         setSlideDirection("left");
//         setCurrentIndex((prev) => (prev + 1) % notifications.length);
//       }, 4000);

//       return () => clearInterval(interval);
//     }
//   }, [notifications.length, expanded]);

//   // Pulsing effect for unread notifications
//   useEffect(() => {
//     const pulseInterval = setInterval(() => {
//       setIsVisible(false);
//       setTimeout(() => setIsVisible(true), 150);
//     }, 3000);

//     return () => clearInterval(pulseInterval);
//   }, []);

//   if (notifications.length === 0) return null;

//   const unreadCount = notifications.filter((n) => !n.read).length;
//   const currentNotification = notifications[currentIndex];

//   const getNotificationIcon = (type: string) => {
//     switch (type) {
//       case "exam":
//         return <GradeIcon fontSize="small" />;
//       case "assignment":
//         return <AssignmentIcon fontSize="small" />;
//       case "announcement":
//         return <AnnouncementIcon fontSize="small" />;
//       case "grade":
//         return <GradeIcon fontSize="small" />;
//       default:
//         return <InfoIcon fontSize="small" />;
//     }
//   };

//   const getNotificationGradient = (type: string, priority: string) => {
//     if (priority === "high") {
//       return "linear-gradient(135deg, #ff5722 0%, #ff8a50 100%)";
//     }
//     switch (type) {
//       case "exam":
//         return "linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)";
//       case "assignment":
//         return "linear-gradient(135deg, #2196f3 0%, #64b5f6 100%)";
//       case "announcement":
//         return "linear-gradient(135deg, #4caf50 0%, #81c784 100%)";
//       case "grade":
//         return "linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)";
//       default:
//         return "linear-gradient(135deg, #607d8b 0%, #90a4ae 100%)";
//     }
//   };

//   const getNotificationColor = (type: string, priority: string) => {
//     if (priority === "high") return "#ff5722";
//     switch (type) {
//       case "exam":
//         return "#f57c00";
//       case "assignment":
//         return "#1976d2";
//       case "announcement":
//         return "#388e3c";
//       case "grade":
//         return "#7b1fa2";
//       default:
//         return "#455a64";
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffTime = Math.abs(now.getTime() - date.getTime());
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//     if (diffDays === 1) return "Today";
//     if (diffDays === 2) return "Yesterday";
//     if (diffDays <= 7) return `${diffDays - 1} days ago`;
//     return date.toLocaleDateString();
//   };

//   const handlePrevious = () => {
//     setSlideDirection("right");
//     setCurrentIndex(
//       (prev) => (prev - 1 + notifications.length) % notifications.length
//     );
//   };

//   const handleNext = () => {
//     setSlideDirection("left");
//     setCurrentIndex((prev) => (prev + 1) % notifications.length);
//   };

//   const getPriorityProps = (priority: string) => {
//     switch (priority) {
//       case "high":
//         return {
//           color: "#d32f2f",
//           bg: "#ffebee",
//           glow: "0 0 20px rgba(255, 87, 34, 0.3)",
//           pulse: true,
//         };
//       case "medium":
//         return {
//           color: "#f57c00",
//           bg: "#fff3e0",
//           glow: "0 0 15px rgba(255, 152, 0, 0.2)",
//           pulse: false,
//         };
//       case "low":
//         return {
//           color: "#388e3c",
//           bg: "#e8f5e8",
//           glow: "0 0 10px rgba(76, 175, 80, 0.15)",
//           pulse: false,
//         };
//       default:
//         return {
//           color: "#455a64",
//           bg: "#f5f5f5",
//           glow: "none",
//           pulse: false,
//         };
//     }
//   };

//   return (
//     <Fade in={isVisible} timeout={300}>
//       <Paper
//         elevation={8}
//         sx={{
//           width: "100%",
//           borderRadius: 1,
//           mb: 3,
//           overflow: "hidden",
//           position: "relative",
//           background: "linear-gradient(135deg, #e0e6ffff 0%, #ffffffff 100%)",
//           boxShadow: "0 8px 32px rgba(102, 126, 234, 0.25)",
//           border: "1px solid rgba(255, 255, 255, 0.18)",
//           backdropFilter: "blur(20px)",
//           "&::before": {
//             content: '""',
//             position: "absolute",
//             top: 0,
//             left: 0,
//             right: 0,
//             height: "4px",
//             background:
//               "linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7)",
//             animation: "shimmer 2s linear infinite",
//           },
//           "@keyframes shimmer": {
//             "0%": { backgroundPosition: "-200% center" },
//             "100%": { backgroundPosition: "200% center" },
//           },
//         }}
//       >
//         {/* Animated Header */}
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             borderRadius: 0,
//             // border: `2px solid black`,
//             px: 3,
//             py: 2.5,
//             background: "rgba(255, 255, 255, 0.95)",
//             backdropFilter: "blur(20px)",
//             borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
//           }}
//         >
//           <Box display="flex" alignItems="center" gap={2}>
//             <Badge
//               badgeContent={unreadCount}
//               color="error"
//               sx={{
//                 "& .MuiBadge-badge": {
//                   animation: unreadCount > 0 ? "pulse 2s infinite" : "none",
//                   "@keyframes pulse": {
//                     "0%": { transform: "scale(1)" },
//                     "50%": { transform: "scale(1.2)" },
//                     "100%": { transform: "scale(1)" },
//                   },
//                 },
//               }}
//             >
//               <Box
//                 sx={{
//                   background: getNotificationGradient(
//                     currentNotification?.type || "info",
//                     currentNotification?.priority || "low"
//                   ),
//                   borderRadius: "50%",
//                   p: 1,
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",

//                   color: "white",
//                   boxShadow: getPriorityProps(
//                     currentNotification?.priority || "low"
//                   ).glow,
//                 }}
//               >
//                 <NotificationsIcon />
//               </Box>
//             </Badge>

//             <Box>
//               <Typography
//                 variant="h6"
//                 fontWeight={700}
//                 sx={{
//                   background: "linear-gradient(45deg, #667eea, #764ba2)",
//                   backgroundClip: "text",
//                   WebkitBackgroundClip: "text",
//                   WebkitTextFillColor: "transparent",
//                   textShadow: "none",
//                 }}
//               >
//                 Notifications
//               </Typography>
//               <Typography variant="caption" color="text.secondary">
//                 {notifications.length} total • {unreadCount} unread
//               </Typography>
//             </Box>
//           </Box>

//           <Box display="flex" alignItems="center" gap={1}>
//             {/* Navigation Controls */}
//             {notifications.length > 1 && !expanded && (
//               <>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   sx={{
//                     color: "primary.main",
//                     "&:hover": {
//                       background: "rgba(102, 126, 234, 0.1)",
//                       transform: "scale(1.1)",
//                     },
//                   }}
//                 >
//                   <NavigateBeforeIcon />
//                 </IconButton>

//                 <Box display="flex" gap={0.5} mx={1}>
//                   {notifications.map((_, index) => (
//                     <Box
//                       key={index}
//                       onClick={() => setCurrentIndex(index)}
//                       sx={{
//                         width: 8,
//                         height: 8,
//                         borderRadius: "50%",
//                         bgcolor:
//                           currentIndex === index
//                             ? "primary.main"
//                             : "action.disabled",
//                         cursor: "pointer",
//                         transition: "all 0.3s ease",
//                         "&:hover": { transform: "scale(1.3)" },
//                       }}
//                     />
//                   ))}
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   sx={{
//                     color: "primary.main",
//                     "&:hover": {
//                       background: "rgba(102, 126, 234, 0.1)",
//                       transform: "scale(1.1)",
//                     },
//                   }}
//                 >
//                   <NavigateNextIcon />
//                 </IconButton>
//               </>
//             )}

//             {notifications.length > 1 && (
//               <Tooltip title={expanded ? "Hide all" : "Show all"}>
//                 <IconButton
//                   size="small"
//                   onClick={() => setExpanded(!expanded)}
//                   sx={{
//                     color: "primary.main",
//                     ml: 1,
//                     "&:hover": {
//                       background: "rgba(102, 126, 234, 0.1)",
//                       transform: "rotate(180deg)",
//                     },
//                     transition: "all 0.3s ease",
//                   }}
//                 >
//                   {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
//                 </IconButton>
//               </Tooltip>
//             )}
//           </Box>
//         </Box>

//         {/* Active notification with slide animation */}
//         {!expanded && currentNotification && (
//           <Slide
//             direction={slideDirection}
//             in={true}
//             key={currentNotification.id}
//             timeout={500}
//           >
//             <Box
//               sx={{
//                 p: 3,
//                 // border: `2px solid black`,
//                 borderRadius: 0,
//                 background: "rgba(255, 255, 255, 0.9)",
//                 backdropFilter: "blur(10px)",
//                 position: "relative",
//                 "&::before": {
//                   content: '""',
//                   position: "absolute",
//                   left: 0,
//                   top: 0,
//                   bottom: 0,
//                   width: "6px",
//                   background: getNotificationGradient(
//                     currentNotification.type,
//                     currentNotification.priority
//                   ),
//                   boxShadow: getPriorityProps(currentNotification.priority)
//                     .glow,
//                 },
//               }}
//             >
//               <Box display="flex" alignItems="center" gap={3}>
//                 <Grow in={true} timeout={800}>
//                   <Box
//                     sx={{
//                       background: getNotificationGradient(
//                         currentNotification.type,
//                         currentNotification.priority
//                       ),
//                       borderRadius: 1,
//                       p: 1.5,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       color: "white",
//                       boxShadow: getPriorityProps(currentNotification.priority)
//                         .glow,
//                       animation: getPriorityProps(currentNotification.priority)
//                         .pulse
//                         ? "glow 2s ease-in-out infinite alternate"
//                         : "none",
//                       "@keyframes glow": {
//                         "0%": {
//                           boxShadow: getPriorityProps(
//                             currentNotification.priority
//                           ).glow,
//                         },
//                         "100%": {
//                           boxShadow: `${
//                             getPriorityProps(currentNotification.priority).glow
//                           }, 0 0 30px ${getNotificationColor(
//                             currentNotification.type,
//                             currentNotification.priority
//                           )}`,
//                         },
//                       },
//                     }}
//                   >
//                     {getNotificationIcon(currentNotification.type)}
//                   </Box>
//                 </Grow>

//                 <Box flex={1}>
//                   <Box display="flex" alignItems="center" gap={1} mb={1}>
//                     <Chip
//                       label={currentNotification.priority.toUpperCase()}
//                       size="small"
//                       sx={{
//                         backgroundColor: getPriorityProps(
//                           currentNotification.priority
//                         ).bg,
//                         color: getPriorityProps(currentNotification.priority)
//                           .color,
//                         fontWeight: 700,
//                         fontSize: "0.7rem",
//                         boxShadow: getPriorityProps(
//                           currentNotification.priority
//                         ).pulse
//                           ? "0 0 10px rgba(255, 87, 34, 0.3)"
//                           : "none",
//                         animation: getPriorityProps(
//                           currentNotification.priority
//                         ).pulse
//                           ? "chipPulse 2s ease-in-out infinite alternate"
//                           : "none",
//                         "@keyframes chipPulse": {
//                           "0%": { transform: "scale(1)" },
//                           "100%": { transform: "scale(1.05)" },
//                         },
//                       }}
//                     />

//                     <Chip
//                       label={currentNotification.type.toUpperCase()}
//                       size="small"
//                       variant="outlined"
//                       sx={{
//                         textTransform: "capitalize",
//                         borderColor: getNotificationColor(
//                           currentNotification.type,
//                           currentNotification.priority
//                         ),
//                         color: getNotificationColor(
//                           currentNotification.type,
//                           currentNotification.priority
//                         ),
//                       }}
//                     />

//                     {!currentNotification.read && (
//                       <Box
//                         sx={{
//                           width: 10,
//                           height: 10,
//                           borderRadius: "50%",
//                           bgcolor: "error.main",
//                           animation:
//                             "newNotification 1.5s ease-in-out infinite",
//                           "@keyframes newNotification": {
//                             "0%, 100%": { opacity: 1, transform: "scale(1)" },
//                             "50%": { opacity: 0.6, transform: "scale(1.2)" },
//                           },
//                         }}
//                       />
//                     )}
//                   </Box>

//                   {/* <Typography
//                     variant="body1"
//                     fontWeight={currentNotification.read ? 400 : 700}
//                     color="text.primary"
//                     sx={{
//                       mb: 1,
//                       lineHeight: 1.4,
//                       textShadow:
//                         currentNotification.priority === "high"
//                           ? "0 1px 2px rgba(0,0,0,0.1)"
//                           : "none",
//                     }}
//                   >
//                     {currentNotification.message}
//                   </Typography> */}
//                   <Typography
//                     variant="body1"
//                     fontWeight={currentNotification.read ? 400 : 600}
//                     color="text.primary"
//                     sx={{ mb: 1, lineHeight: 1.4 }}
//                   >
//                     {currentNotification.message
//                       .split("{link}")
//                       .map((part, i, arr) =>
//                         i === arr.length - 1 ? (
//                           part
//                         ) : (
//                           <React.Fragment key={i}>
//                             {part}
//                             <Link
//                               href={`${window.location.pathname.replace(
//                                 /\/$/,
//                                 ""
//                               )}/${currentNotification.url.replace(
//                                 /^\/+/,
//                                 ""
//                               )}`}
//                               style={{
//                                 color: "#1976d2",
//                                 fontWeight: 600,
//                                 textDecoration: "underline",
//                               }}
//                             >
//                               here
//                             </Link>
//                           </React.Fragment>
//                         )
//                       )}
//                   </Typography>

//                   <Box display="flex" alignItems="center" gap={1}>
//                     <ScheduleIcon
//                       fontSize="small"
//                       sx={{
//                         color: getNotificationColor(
//                           currentNotification.type,
//                           currentNotification.priority
//                         ),
//                       }}
//                     />
//                     <Typography
//                       variant="caption"
//                       sx={{
//                         color: getNotificationColor(
//                           currentNotification.type,
//                           currentNotification.priority
//                         ),
//                         fontWeight: 600,
//                       }}
//                     >
//                       {formatDate(currentNotification.date)}
//                     </Typography>
//                   </Box>
//                 </Box>
//               </Box>
//             </Box>
//           </Slide>
//         )}

//         {/* Expanded view with staggered animations */}
//         <Collapse in={expanded} timeout={600}>
//           <Box sx={{ p: 2, background: "rgba(255, 255, 255, 0.9)" }}>
//             {notifications.map((notif, index) => (
//               <Grow in={expanded} key={notif.id} timeout={300 + index * 100}>
//                 <Paper
//                   elevation={3}
//                   sx={{
//                     p: 2.5,
//                     mb: 2,
//                     borderRadius: 1,
//                     background: notif.read
//                       ? "rgba(255, 255, 255, 0.9)"
//                       : "linear-gradient(135deg, rgba(33, 150, 243, 0.05) 0%, rgba(103, 58, 183, 0.05) 100%)",
//                     border: notif.read
//                       ? "1px solid rgba(0, 0, 0, 0.08)"
//                       : `1px solid ${getNotificationColor(
//                           notif.type,
//                           notif.priority
//                         )}40`,
//                     position: "relative",
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       transform: "translateY(-2px) scale(1.01)",
//                       boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
//                     },
//                     "&::before": {
//                       content: '""',
//                       position: "absolute",
//                       left: 0,
//                       top: 0,
//                       bottom: 0,
//                       width: "4px",
//                       background: getNotificationGradient(
//                         notif.type,
//                         notif.priority
//                       ),
//                       borderTopLeftRadius: 12,
//                       borderBottomLeftRadius: 12,
//                     },
//                   }}
//                 >
//                   <Box display="flex" alignItems="center" gap={2}>
//                     <Box
//                       sx={{
//                         background: getNotificationGradient(
//                           notif.type,
//                           notif.priority
//                         ),
//                         borderRadius: "50%",
//                         p: 1,
//                         color: "white",
//                         boxShadow: getPriorityProps(notif.priority).glow,
//                       }}
//                     >
//                       {getNotificationIcon(notif.type)}
//                     </Box>

//                     <Box flex={1}>
//                       <Box display="flex" alignItems="center" gap={1} mb={0.5}>
//                         <Chip
//                           label={notif.priority.toUpperCase()}
//                           size="small"
//                           sx={{
//                             backgroundColor: getPriorityProps(notif.priority)
//                               .bg,
//                             color: getPriorityProps(notif.priority).color,
//                             fontWeight: 600,
//                             fontSize: "0.65rem",
//                           }}
//                         />
//                         <Chip
//                           label={notif.type.toUpperCase()}
//                           size="small"
//                           variant="outlined"
//                           sx={{ fontSize: "0.65rem" }}
//                         />
//                         {!notif.read && (
//                           <DotIcon sx={{ color: "error.main", fontSize: 12 }} />
//                         )}
//                       </Box>

//                       <Typography
//                         fontWeight={notif.read ? 400 : 600}
//                         variant="body2"
//                         sx={{ mb: 0.5, lineHeight: 1.4 }}
//                       >
//                         {notif.message}
//                       </Typography>

//                       <Typography
//                         variant="caption"
//                         sx={{
//                           color: getNotificationColor(
//                             notif.type,
//                             notif.priority
//                           ),
//                           fontWeight: 500,
//                         }}
//                       >
//                         {formatDate(notif.date)}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Paper>
//               </Grow>
//             ))}
//           </Box>
//         </Collapse>
//       </Paper>
//     </Fade>
//   );
// };

// export default NotificationHelloBar;
