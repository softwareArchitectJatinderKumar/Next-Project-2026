
"use client";

import React, { useEffect, useRef, useState } from 'react';
import {
  Card,
  Grid,
  Typography,
  Box,
  Divider,
  Paper,
  Skeleton,
} from '@mui/material';
import Breadcrumb from '@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import { getAcademicCaledarAction } from '@/app/actions/AcademicCaledarAction/getAcademicCaledarAction';
import { decryptDataforResponse } from '@/app/api/services/auth/Encrptdecrpt';
import { useSession } from 'next-auth/react';
import CalendarPopup from './CalendarPopup';
import TimeTablePopup from '../HomePageViews/Popup/TimeTablePopup/TimeTablePopup';

const BCrumb = [
  { to: "/dashboard", title: "Home" },
  { title: " Academic Calendar" },
];

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const Calendar = ({ onDataFetched }: any) => {
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const { data: session } = useSession();
  const [calendardata, setCalendardata] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedHoliday, setSelectedHoliday] = useState<any>(null);
  const isDataFetched = useRef(false);
  const [allData, setAllData] = useState<any[]>([]);


  const [isPopupOpen, setIsPopupOpen] = useState(false);


  console.log("selectede data ", selectedDate)

  const [today, setToday] = useState(new Date().toDateString());

  // Auto-update today's date every hour
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().toDateString();
      setToday(now);
    }, 60 * 60 * 1000); // every hour
    return () => clearInterval(interval);
  }, []);

  const handleOpenPopup = (day: any) => {
    setSelectedDate(day);
    // setOpen(true);
    setSelectedHoliday(day);
    setDrawerOpen(true);
  };

  const handleClosePopup = () => {
    setOpen(false);
    setSelectedDate(null);
    setDrawerOpen(false);
  };


  const handleTimeTableOpenPopup = () => {
    setIsPopupOpen(true)
  };


  function formatMonthRange(days: any[]) {
    const monthSet = new Set<string>();
    days.forEach(day => {
      const date = new Date(day.date);
      const monthName = date.toLocaleString('default', { month: 'short' });
      monthSet.add(monthName);
    });
    return Array.from(monthSet).join(' - ');
  }

  function normalizeDays(days: any[]) {
    const dayMap = new Map<string, any>();
    const weekDates = days.map(d => new Date(d.date).getTime());
    const weekStartDate = Math.min(...weekDates);

    days.forEach(day => {
      const dayTime = new Date(day.date).getTime();
      if (day.dayName === "Mon" && dayTime > weekStartDate) {
        return;
      }
      dayMap.set(day.dayName, day);
    });

    return daysOfWeek.map(dayName =>
      dayMap.has(dayName) ? dayMap.get(dayName) : { dayName, empty: true }
    );
  }

  useEffect(() => {
    const fetchPlacementData = async () => {
      if (!session || isDataFetched.current) return;

      try {
        setLoading(true);
        const response = await getAcademicCaledarAction();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

        if (response.status === "success") {
          const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          // console.log("calender", parsedData)

          setAllData(parsedData);

          const cleanedWeeks: any[] = [];

          parsedData.forEach((week: any, index: number) => {
            const correctedDays: any[] = [];
            const misplacedDays: any[] = [];

            const weekDates = week.days.map((d: any) => new Date(d.date).getTime());
            const weekStartDate = Math.min(...weekDates);

            week.days.forEach((day: any) => {
              const dayTime = new Date(day.date).getTime();
              if (day.dayName === "Mon" && dayTime > weekStartDate) {
                misplacedDays.push(day);
              } else {
                correctedDays.push(day);
              }
            });

            cleanedWeeks.push({
              ...week,
              days: correctedDays,
            });

            if (misplacedDays.length > 0) {
              const nextWeek = parsedData[index + 1];
              if (nextWeek) {
                nextWeek.days = [...misplacedDays, ...nextWeek.days];
              } else {
                cleanedWeeks.push({
                  weekNumber: week.weekNumber + 1,
                  month: '',
                  days: misplacedDays,
                });
              }
            }
          });

          setCalendardata(cleanedWeeks);
          onDataFetched(response.ApiData);
          isDataFetched.current = true;
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchPlacementData();
  }, [session?.user?.token, onDataFetched]);

  const getFirstAndLastDates = (data: any[]) => {
    let allDates: string[] = [];
    data.forEach(week => {
      week.days.forEach((day: any) => {
        if (day.date) allDates.push(day.date);
      });
    });
    const sortedDates = allDates.sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    return {
      firstDate: sortedDates[0],
      lastDate: sortedDates[sortedDates.length - 1],
    };
  };

  const { firstDate, lastDate } = getFirstAndLastDates(calendardata);





  return (
    <>






      <Breadcrumb title=" Academic Calendar" items={BCrumb} />

      <Card>

        <Box
          sx={{
            mb: 2,
            display: { lg: 'flex' },
            justifyContent: "end",
            alignItems: 'center',
            gap: 2,
            flexWrap: 'nowrap',
          }}
        >


          <Box sx={{ display: { lg: 'flex' }, alignItems: 'center', gap: 2 }}>
            <Box display="flex" alignItems="center" gap={1} sx={{ marginBottom: 1 }}>
              <Box sx={{ width: 26, height: 26, borderRadius: '4px', border: '2px solid #FFA000' }} />
              <Typography variant="body2">Commencement of Classes</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1} sx={{ marginBottom: 1 }}>
              <Box sx={{ width: 28, height: 28, borderRadius: '4px', bgcolor: 'success.main', border: '2px solid success.main' }} />
              <Typography variant="body2">Today</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1} sx={{ marginBottom: 1 }}>
              <Box sx={{ width: 28, height: 28, borderRadius: '6px', border: '2px solid #FF4D4D' }} />
              <Typography variant="body2">Mid Term Test</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1} sx={{ marginBottom: 1 }}>
              <Box sx={{ width: 28, height: 28, borderRadius: '4px', bgcolor: '#1976D2', border: '1px solid #aaa' }} />
              <Typography variant="body2">Holiday</Typography>
            </Box>
          </Box>
        </Box>

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <Box p={0}>
            <Grid container spacing={2}>
              {calendardata.map((data, index) => {
                const normalizedDays = normalizeDays(data.days);
                const weekLabel = data.days[0]?.weekDescription || '';
                // const weekLabel = data.days[0]?.label || '';

                const monthRange = formatMonthRange(data.days);
                const todayStr = new Date().toDateString();

                return (
                  <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
                    <Paper elevation={3} sx={{ p: 2, height: '100%' }}>
                      <Typography
                        variant="h6"
                        align="center"
                        fontWeight="bold"
                        color="primary"
                        gutterBottom
                      >
                        Week {data.weekNumber} ({monthRange})
                      </Typography>

                      <Box display="flex" gap={2} mb={1.5} p={1}>
                        {normalizedDays.map((day, i) => {
                          if (day.empty) return <Box key={i} sx={{ flex: 1 }} />;

                          const dateObj = new Date(day.date);
                          const isHoliday = day.entryType?.includes("Holiday");
                          const isToday = new Date(day.date).toDateString() === todayStr;
                          const isStartHighlight = day.date === firstDate;
                          const isEndHighlight = day.date === lastDate;

                          const label = day.label || "";
                          const mitRegex = /\b(mid\s*term\s*test|mtt|mit)\b/i;
                          const hasMIT = mitRegex.test(label);

                          const prev = normalizedDays[i - 1];
                          const next = normalizedDays[i + 1];
                          const prevHasMIT = prev && !prev.empty && mitRegex.test(prev.label || "");
                          const nextHasMIT = next && !next.empty && mitRegex.test(next.label || "");

                          let mitBorderRadius;
                          if (hasMIT && !prevHasMIT && !nextHasMIT) mitBorderRadius = "6px";
                          else if (hasMIT && !prevHasMIT) mitBorderRadius = "6px 0 0 6px";
                          else if (hasMIT && !nextHasMIT) mitBorderRadius = "0 6px 6px 0";
                          else mitBorderRadius = 0;

                          const mtTop = hasMIT ? "2px solid #FF4D4D" : "none";
                          const mtBottom = hasMIT ? "2px solid #FF4D4D" : "none";
                          const mtLeft = hasMIT && !prevHasMIT ? "2px solid #FF4D4D" : "none";
                          const mtRight = hasMIT && !nextHasMIT ? "2px solid #FF4D4D" : "none";

                          return (
                            <Box
                              key={i}
                              sx={{
                                flex: 1,
                                textAlign: "center",
                              }}
                            >
                              {/* Day Name */}
                              <Typography
                                variant="caption"
                                fontWeight="bold"
                                color="text.secondary"
                                display="block"
                                sx={{ marginBottom: 2 }}
                              >
                                {day.dayName}
                              </Typography>

                              {/* Date Box */}
                              <Box
                                sx={{
                                  // marginBottom: 2,
                                  py: 0.6,
                                  fontSize: "0.875rem",
                                  fontWeight: isHoliday ? "bold" : "normal",
                                  color: isHoliday || isToday ? "white" : "",
                                  backgroundColor:

                                    isHoliday
                                      ? "#1976D2"
                                      : isToday
                                        ? "success.main"
                                        : "transparent",
                                  cursor: isHoliday || isToday ? "pointer" : "default",

                                  borderTop: mtTop,
                                  borderBottom: mtBottom,
                                  borderLeft: mtLeft,
                                  borderRight: mtRight,
                                  borderRadius: hasMIT ? mitBorderRadius : "4px",

                                  margin: -1,
                                  position: "relative",
                                  zIndex: hasMIT ? 2 : 1,

                                  ...(isToday && !hasMIT && {
                                    border: "2px solid",
                                    borderColor: "success.main",
                                    borderRadius: "4px",
                                  }),
                                  ...((isStartHighlight || isEndHighlight) &&
                                    !hasMIT && {
                                    border: "2px solid #FFA000",
                                    borderRadius: "4px",
                                  }),
                                }}
                                onClick={() => {
                                  if (isHoliday) {
                                    handleOpenPopup(day);
                                  } else if (isToday) {
                                    handleTimeTableOpenPopup();
                                  }
                                }}
                              >
                                {dateObj.getDate()}
                              </Box>
                            </Box>
                          );
                        })}
                      </Box>


                      <Divider sx={{ my: 1 }} />
                      <Typography
                        variant="subtitle2"
                        align="center"
                        color="secondary"
                        fontWeight="medium"
                      >
                        {weekLabel}
                      </Typography>
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>

            {/* Color legend */}
            <Card sx={{ mt: 3, p: 3, boxShadow: 3 }}>


              <Typography
                variant="subtitle1"
                gutterBottom
                sx={{
                  // fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  mb: { xs: 1, lg: 0 },
                  gap: 0.5,
                }}
              >
                <b>Note :</b> The above mentioned dates are tentative and these are subject to change whenever necessary, as per management's decision.
              </Typography>



            </Card>



            <CalendarPopup
              open={open}

              handleClose={handleClosePopup}
              title="Holiday Info"
              data={allData}
              holiDaySelect={selectedDate}
              drawerOpen={drawerOpen}
              setDrawerOpen={setDrawerOpen}
            />

            <TimeTablePopup
              open={isPopupOpen}
              handleClose={() => setIsPopupOpen(false)}
              title={"Time Table"}
            />

          </Box>



        )}
      </Card>
    </>
  );
};

const LoadingSkeleton = () => {
  return (
    <Box p={0}>
      <Grid container spacing={2}>
        {Array.from({ length: 9 }).map((_, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} key={index}>
            <Paper elevation={3} sx={{ p: 2, height: "100%" }}>
              <Skeleton variant="text" width="70%" height={30} sx={{ mx: "auto", mb: 2 }} />
              <Box display="flex" gap={1.5} mb={1}>
                {Array.from({ length: 7 }).map((_, i) => (
                  <Skeleton key={i} variant="text" width="100%" height={20} />
                ))}
              </Box>
              <Box display="flex" gap={2} p={1} >
                {Array.from({ length: 7 }).map((_, i) => (
                  <Skeleton key={i} variant="rectangular" width="100%" height={28} />
                ))}
              </Box>
              <Divider sx={{ my: 1 }} />
              <Skeleton variant="text" width="60%" height={24} sx={{ mx: "auto" }} />
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mt: 3, p: 3, boxShadow: 3 }}>
        <Box sx={{ display: { lg: "flex" }, alignItems: "center", gap: 1, flexWrap: "nowrap" }}>
          <Skeleton variant="circular" width={30} height={30} />
          <Skeleton variant="text" width={100} height={24} />
          <Box sx={{ display: { lg: "flex" }, alignItems: "center", gap: 2 }}>
            {[...Array(4)].map((_, i) => (
              <Box key={i} display="flex" alignItems="center" gap={1}>
                <Skeleton variant="rectangular" width={26} height={26} />
                <Skeleton variant="text" width={80} height={20} />
              </Box>
            ))}
          </Box>
        </Box>
      </Card>
    </Box>
  );
};

export default Calendar;


















