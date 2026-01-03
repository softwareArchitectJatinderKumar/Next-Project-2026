import React from "react";
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { IconClock, IconDownload } from "@tabler/icons-react";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import Modal from "@mui/material/Modal";
import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { Button, useMediaQuery, useTheme } from "@mui/material";

import {
    IconX,
} from "@tabler/icons-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export interface TimeTable {
    rowNum: string;
    blinking: string;
    termId: string;
    attendanceDay: string;
    dprTime: string;
    classinMinutes: string;
    startTime: string;
    endTime: string;
    hrs: string;
    minutes: string;
    details: any;
    clashStatus: string;
    roomNumber: string;
    section: string;
    courseCode: string;
    attendanceType: string;
    apiData: any
}

const Weekly = ({ apiData }: any) => {
    // console.log("Week data:", apiData);
    const [open, setOpen] = React.useState<boolean>(false);
    const [details, setDetails] = React.useState<{ Details: any } | null>(null);
    const [multiplier, setMultiplier] = React.useState(window.innerWidth < 1024 ? 3.9 : 7);
    const [value, setValue] = React.useState("");

    const sortTimeTable = (timeTable: TimeTable[]) => {
        const daysOrder = ["mon", "tue", "wed", "thu", "fri", "sat"];
        return timeTable.sort((a, b) => {
            const dayA = a.attendanceDay.toLocaleLowerCase();
            const dayB = b.attendanceDay.toLocaleLowerCase();
            if (dayA === dayB) {
                return a.startTime.localeCompare(b.startTime);
            }
            return daysOrder.indexOf(dayA) - daysOrder.indexOf(dayB);
        });
    };

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 600) setMultiplier(7.2);
            else if (window.innerWidth < 1024) setMultiplier(7);
            else setMultiplier(7.2);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const handleOpen = () => {
        setOpen(true); // Open the modal
    };

    const handleClose = () => {
        setOpen(false); // Close the modal
        setDetails(null); // Reset the details when closing the modal
    };

    const calculateMarginBottom = (start: string, end: string, courseCode?: string) => {
        try {
            const [startHour, startMin] = start.split(':').map(Number);
            const [endHour, endMin] = end.split(':').map(Number);
            const totalStartMinutes = startHour * 60 + startMin;
            const totalLastMinutes = endHour * 60 + endMin;
            const diffMinutes = Math.abs(totalStartMinutes - totalLastMinutes);

            if (courseCode) {
                let courseCodeLength = courseCode.split(',').length;
                if (courseCodeLength > 1) {
                    return (((((diffMinutes / 60)) * 2) - 1.25) * multiplier) - courseCodeLength - 0.2;
                }
            }
            return (((((diffMinutes / 60)) * 2) - 1.25) * multiplier);
        } catch (error) {
            return 0;
        }
    };

    const calculateMarginTop = (start: string, last: string) => {
        try {
            if (!dprTime || dprTime.length === 0) {
                throw new Error("dprTime is undefined or empty.");
            }
            last = dprTime[0];

            const [startHour, startMin] = start.split(':').map(Number);
            const [lastHour, lastMin] = last.split(':').map(Number);

            const totalStartMinutes = startHour * 60 + startMin;
            const totalLastMinutes = lastHour * 60 + lastMin;
            const diffMinutes = totalStartMinutes - totalLastMinutes;

            return Math.abs((diffMinutes / 30) * multiplier);
        } catch (error) {
            return 0;
        }
    };

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };

    const styleForModal = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        border: '0px',
        bgcolor: 'background.paper',
        boxShadow: 24,
        pt: 2,
        px: 4,
        pb: 3,
    };

    const [error, setError] = useState<string | null>(null);
    const { data: session } = useSession();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const currentDay = new Date()
        .toLocaleString("en-us", { weekday: "short" })
        .toLowerCase();

    const [activeDay, setActiveDay] = useState<string>(currentDay);
    const isDataFetched = useRef(false);
    const [weekData, setWeekData] = useState<any[]>(apiData);
    const [weekName, setWeekName] = useState<string>("");
    const [attendanceDay, setAttendenceDay] = useState<any[]>([]);
    const [DPRTimes, setDPRTimes] = useState<any[]>([]);
function formatDate(dateStr: string) {
  if (!dateStr) return '';
  
  // Handle both Date objects and string formats
  if (typeof dateStr === 'string') {
    dateStr = dateStr.split('T')[0];
    const [year, month, day] = dateStr.split("-").map(Number);
    const formattedDay = String(day).padStart(2, '0');
    const formattedMonth = String(month).padStart(2, '0');
    return `${formattedDay}-${formattedMonth}-${year}`;
  }
  
  return '';
}

    useEffect(() => {
        if (weekData.length > 0) {
            const allStartTimes = weekData.map((time: any) => time.StartTime);
            const allEndTimes = weekData.map((time: any) => time.EndTime);
            
            const minStartTime = allStartTimes.reduce((min: string, time: string) => 
                time < min ? time : min, allStartTimes[0]
            );
            const maxEndTime = allEndTimes.reduce((max: string, time: string) => 
                time > max ? time : max, allEndTimes[0]
            );
            setDPRTimeRange(`${minStartTime}-${maxEndTime}`);
        }
    }, [weekData]);

    const [DPRtimeRange, setDPRTimeRange] = React.useState<string>()

    const dprTimeArray = (selectedDay?: string, timeRange?: string) => {
        try {
            let dayTimes: any[] = [];

            if (selectedDay) {
                dayTimes = weekData.filter(
                    (time: any) =>
                        formatDate(time.AttendanceDate).toLocaleLowerCase() ===
                        selectedDay.toLocaleLowerCase()
                );
            } else if (timeRange) {
                const [startRange, endRange] = timeRange
                    .split("-")
                    .map((time) => time.trim());
                dayTimes = weekData.filter(
                    (time: any) => time.StartTime >= startRange && time.EndTime <= endRange
                );
            } else {
                dayTimes = weekData;
            }

            if (dayTimes.length === 0) return [];

            const startTimes = dayTimes.map((time) => time.StartTime);
            const endTimes = dayTimes.map((time) => time.EndTime);

            const minStartTime = startTimes.reduce(
                (min, time) => (time < min ? time : min),
                startTimes[0]
            );
            const maxEndTime = endTimes.reduce(
                (max, time) => (time > max ? time : max),
                endTimes[0]
            );

            const [startHour, startMin] = minStartTime.split(":").map(Number);
            const [endHour, endMin] = maxEndTime.split(":").map(Number);

            const times: string[] = [];

            for (let i = startHour; i <= endHour; i++) {
                times.push(`${i}:00`);
                if (!(i === endHour && endMin === 0)) {
                    times.push(`${i}:30`);
                }
            }

            return times;
        } catch (error) {
            return [];
        }
    };

    const tableRef = useRef<HTMLDivElement>(null);
    const exportToPdf = async () => {
        if (!tableRef.current) {
            alert("Table not found!");
            return;
        }

        const originalStyles = {
            position: tableRef.current.style.position,
            overflow: tableRef.current.style.overflow,
            width: tableRef.current.style.width,
            height: tableRef.current.style.height,
        };

        const originalViewport = document.querySelector('meta[name="viewport"]');
        if (originalViewport) {
            originalViewport.setAttribute('content', 'width=1200');
        }

        tableRef.current.style.position = 'absolute';
        tableRef.current.style.overflow = 'visible';
        tableRef.current.style.width = '1200px';
        tableRef.current.style.height = 'auto';

        const tabPanels = tableRef.current.querySelectorAll('.MuiTabPanel-root');
        tabPanels.forEach((panel: any) => {
            panel.style.padding = '24px 0 0';
        });

        const tabs = tableRef.current.querySelectorAll('.MuiTab-root');
        tabs.forEach((tab: any) => {
            tab.style.pointerEvents = 'auto';
        });

        const totalHeight = tableRef.current.scrollHeight;

        const canvas = await html2canvas(tableRef.current, {
            scale: 2,
            height: totalHeight,
            width: 1200,
            scrollY: 0,
            scrollX: 0,
            windowHeight: totalHeight,
            useCORS: true,
            allowTaint: true,
        });

        Object.assign(tableRef.current.style, originalStyles);
        if (originalViewport) {
            originalViewport.setAttribute('content', 'width=device-width, initial-scale=1');
        }

        tabs.forEach((tab: any) => {
            tab.style.pointerEvents = '';
        });

        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        const margin = 10;
        const imgWidth = pdfWidth - (margin * 2);
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let position = 0;
        while (position < imgHeight) {
            if (position > 0) {
                pdf.addPage();
            }
            pdf.addImage(
                canvas.toDataURL('image/png'),
                'PNG',
                margin,
                margin - position,
                imgWidth,
                imgHeight
            );
            position += pdfHeight - (margin * 2);
        }

        pdf.save('WeeklyTimetable.pdf');
    };

    const dprTime = window.innerWidth >= 1024 ? dprTimeArray(undefined, DPRtimeRange) : dprTimeArray(value);

    const dates = weekData?.map((time: any) => {
        if (time?.AttendanceDate) {
            const date = new Date(time.AttendanceDate);
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const year = date.getFullYear();
            return `${day}-${month}-${year}`;
        }
        return null;
    }).filter((date, index, self) => date && self.indexOf(date) === index);

    const [showEmptyTab, setShowEmptyTab] = React.useState(true);

    React.useEffect(() => {
        if (weekData.length > 0) {
            const today = new Date();
            const formattedDate = `${today.getDate().toString().padStart(2, '0')}-${(today.getMonth() + 1).toString().padStart(2, '0')}-${today.getFullYear()}`;

            const hasTodayClass = weekData.some((time: any) => formatDate(time.AttendanceDate) === formattedDate);

            if (hasTodayClass) { 
                setValue(formattedDate); 
            } else {
                if (window.innerWidth < 1024) {
                    setValue(formatDate(weekData[0].AttendanceDate));
                }
            }
            
            if (window.innerWidth < 1024) {
                setShowEmptyTab(false);
            }
        }
    }, [weekData]);

    const parseCourseInfo = (courseInfo: string) => {
        const mappings: { [key: string]: string } = {
            G: "Group",
            C: "Course Code",
            R: "Room No",
            S: "Section",
        };

        const parts = courseInfo.split(" / ");
        const parsedObject: { [key: string]: string } = {};

        parsedObject["Class Type"] = parts[0];

        parts.slice(1).forEach((part) => {
            const keyValueMatch = part.match(/([GCRS]):[^/]+/g);

            keyValueMatch?.forEach((match) => {
                const [key, ...valueParts] = match.split(":");
                const value = valueParts.join(":").trim();

                if (mappings[key]) {
                    parsedObject[mappings[key]] = value;
                }
            });
        });

        return parsedObject;
    };

    const filteredDates = dates.filter(date => date !== null);

    return (
        <Box>
            <IconButton color="primary" sx={{
                fontSize: '0.75rem',
                whiteSpace: 'nowrap',
                marginBottom: 2,
                position: "absolute",
                top: { lg: 10, xs: 80 },
                right: { lg: 20, xs: 10 },
            }}>
                <IconDownload width={22} onClick={exportToPdf} />
            </IconButton>

            <Box ref={tableRef} id="dataTable" sx={{
                position: 'relative',
                overflow: 'visible',
                width: '100%',
                '@media print': {
                    '& *': {
                        visibility: 'visible',
                    },
                }
            }}>
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: "divider", position: "sticky", top: 0, zIndex: 1, backgroundColor: 'background.paper' }} >
                        <TabList
                            onChange={handleChange}
                            aria-label="lab API tabs example"
                            variant={window.innerWidth < 1024 ? "scrollable" : "fullWidth"}
                            scrollButtons="auto"
                            allowScrollButtonsMobile
                            TabIndicatorProps={{ style: { display: window.innerWidth > 1024 ? "none" : "block" } }}
                        >
                            {filteredDates.map(date => {
                                const today = new Date();
                                const todayDay = String(today.getDate()).padStart(2, '0');
                                const todayMonth = String(today.getMonth() + 1).padStart(2, '0');
                                const todayYear = today.getFullYear();
                                const todayFormatted = `${todayDay}-${todayMonth}-${todayYear}`;

                                return (
                                    <Tab
                                        key={date}
                                        label={date}
                                        value={date}
                                        sx={{
                                            pointerEvents: `${window.innerWidth > 1024 ? "none" : "auto"}`,
                                            ...(date === todayFormatted && { color: 'primary.main' }),
                                        }}
                                    />
                                );
                            })}
                            {showEmptyTab &&
                                <Tab key="" label="" value="" sx={{ visibility: "hidden", height: 0, minHeight: 0, padding: 0, position: "absolute", }} />
                            }
                        </TabList>
                    </Box>

                    <TabPanel
                        value={value}
                        sx={{
                            "&.MuiTabPanel-root": {
                                padding: "24px 0 0",
                            },
                        }}
                    >
                        <Scrollbar sx={{ height: "100%" }}>
                            <Grid container>
                                <Grid textAlign="left" size={0.7}>
                                    <Stack direction="column" spacing={4} color="gray">
                                        {dprTime.map((time, idx) => (
                                            <Typography variant="subtitle1" key={idx} m={0}>{time}</Typography>
                                        ))}
                                    </Stack>
                                </Grid>
                                <Box sx={window.innerWidth >= 1024 ? { display: 'flex', justifyContent: 'space-around', width: '96%', position: 'absolute', '&::-webkit-scrollbar': { display: 'none' }, scrollbarWidth: 'none', msOverflowStyle: 'none', marginLeft: '2.5rem' } : {}}>
                                    {window.innerWidth >= 1024 ? (
  filteredDates.map(date => {
    const dayName = new Date(date.split('-').reverse().join('-')).toLocaleString('en-us', { weekday: 'short' }).toLowerCase();
    
    return (
      <Grid size={1.7} ml={0} key={date} sx={{ outline: 'none' }}>
        <Box mb={4} sx={{ position: 'relative', height: '100%' }}>
          {weekData
            .filter((time: any) => formatDate(time.AttendanceDate) === date)
            .map((time: any, idx: any) => {
              const marginTop = calculateMarginTop(time.StartTime, dprTime[0] || '9:00');
              return (
                <Paper 
                  elevation={9} 
                  sx={{ 
                    mt: marginTop,
                    position: 'absolute', 
                    width: '10rem', 
                    cursor: "pointer",
                    zIndex: 1
                  }} 
                  key={`${time.RowNum}-${idx}-${time.StartTime}`} 
                  onClick={() => {
                    setDetails(time);
                    handleOpen();
                  }}
                >
                  <Box
                    p={2}
                    sx={{
                      borderWidth: "0 0 0 5px",
                      borderStyle: "solid",
                      borderColor: time.blinking === "blinking" ? "error.main" :
                        (new Date().toLocaleString("en-us", { weekday: "short" }).toLowerCase() === time.AttendanceDay.toLowerCase()) ?
                          "success.main" : "primary.main",
                    }}
                  >
                    <Typography variant="h6">{time.CourseCode}</Typography>
                    <Stack
                      direction="row"
                      spacing={1}
                      color="textSecondary"
                      mb={calculateMarginBottom(time.StartTime, time.EndTime, time.CourseCode)}
                    >
                      <IconClock width={18} />
                      <Typography variant="subtitle1">
                        {time.StartTime} - {time.EndTime}
                      </Typography>
                    </Stack>
                  </Box>
                </Paper>
              );
            })}
        </Box>
      </Grid>
    );
  })
) : (
                                        <Grid size={9} ml={4} position={"relative"} sx={{ height: '100%' }}>
                                            {weekData
                                                .filter((time: any) => formatDate(time.AttendanceDate) === value.toLocaleLowerCase())
                                                .map((time: any, idx: any) => {
                                                    const marginTop = calculateMarginTop(time.StartTime, dprTime[0] || time.StartTime);
                                                    return (
                                                        <Paper 
                                                            elevation={9} 
                                                            sx={{ 
                                                                mt: marginTop,
                                                                position: 'absolute', 
                                                                width: '15rem', 
                                                                cursor: "pointer",
                                                                zIndex: 1
                                                            }} 
                                                            key={`${time.RowNum}-${idx}-${time.StartTime}`} 
                                                            onClick={() => {
                                                                setDetails(time);
                                                                handleOpen();
                                                            }}
                                                        >
                                                            <Box
                                                                p={2}
                                                                sx={{
                                                                    borderWidth: "0 0 0 5px",
                                                                    borderStyle: "solid",
                                                                    borderColor: time.blinking === "blinking" ? "error.main" :
                                                                        (new Date().toLocaleString("en-us", { weekday: "short" }).toLowerCase() === time.AttendanceDay.toLowerCase()) ?
                                                                            "success.main" : "primary.main",
                                                                }}
                                                            >
                                                                <Typography variant="h6">{time.CourseCode}</Typography>
                                                                <Stack
                                                                    direction="row"
                                                                    spacing={1}
                                                                    color="textSecondary"
                                                                    mb={calculateMarginBottom(time.StartTime, time.EndTime)}
                                                                >
                                                                    <IconClock width={18} />
                                                                    <Typography variant="subtitle1">
                                                                        {time.StartTime} - {time.EndTime}
                                                                    </Typography>
                                                                </Stack>
                                                            </Box>
                                                        </Paper>
                                                    );
                                                })}
                                        </Grid>
                                    )}
                                </Box>
                            </Grid>
                        </Scrollbar>
                    </TabPanel>
                    <Modal
                        open={open}
                        onClose={handleClose}
                        aria-labelledby="parent-modal-title"
                        aria-describedby="parent-modal-description"
                    >
                        <Box sx={{ ...styleForModal, width: 400, outline: 'none' }}>
                            <Typography variant="h5" id="parent-modal-title">Details</Typography>
                            {details ? (
                                <>
                                    <Typography variant="h6" sx={{ fontSize: 12 }}>
                                        {typeof details?.Details === "string" &&
                                            Object.entries(parseCourseInfo(details?.Details))
                                                .map(([key, value]) => `${key}: ${value}`)
                                                .join(" | ")}
                                    </Typography>
                                </>
                            ) : (
                                <Typography variant="body2">No details available</Typography>
                            )}
                            <IconButton
                                aria-label="close"
                                onClick={handleClose}
                                sx={(theme) => ({
                                    position: 'absolute',
                                    right: 8,
                                    top: 8,
                                    color: theme.palette.grey[500],
                                })}
                            >
                                <IconX size={24} />
                            </IconButton>
                        </Box>
                    </Modal>
                </TabContext>
            </Box>
        </Box>
    );
};

export default Weekly;