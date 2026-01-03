"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Stack,
  Typography,
  Divider,
  Button,
  Collapse,
  IconButton,
  useTheme,
  Chip,
  Card,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import {
  IconBook,
  IconCategory,
  IconChevronDown,
  IconChevronUp,
  IconDownload,
} from "@tabler/icons-react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import CardContainer from "../Templates/CardContainer";
import Graph from "./Graph/NatureGraph";
import CreditGraph from "./Graph/CreditGraph";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import BasketScheme from "./BasketScheme";
import { SchemeInterface, BasketInterface } from "@/app/api/interfaces/academicaffair/studentSchemeReport/interface";
import { getSchemeData , getBasketData } from "@/app/actions/academicActions/studentProgramScheme";

const Scheme = () => {
  const theme = useTheme();
  const { data: session } = useSession();

  const [getScheme, setScheme] = useState<SchemeInterface[]>([]);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [selectTermId, setSelectTermId] = useState<string>("All");
  const [collapsible, setCollapsible] = useState<boolean[]>([]);
  const [selectedBasket, setSelectedBasket] = useState<BasketInterface[]>([]);
  const gradients = [
    "linear-gradient(135deg,#7c3aed,#60a5fa)",
    "linear-gradient(135deg,#06b6d4,#0ea5b7)",
    "linear-gradient(135deg,#f59e0b,#f97316)",
    "linear-gradient(135deg,#06b6d4,#7dd3fc)",
    "linear-gradient(135deg,#f97316,#efb03b)",
    "linear-gradient(135deg,#60a5fa,#3b82f6)",
    "linear-gradient(135deg,#a78bfa,#8b5cf6)",
  ];
  const getRandomGradient = () =>
    gradients[Math.floor(Math.random() * gradients.length)];

  const getData = async () => {
    const response = await getSchemeData();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setScheme(parsedData);
    setCollapsible(new Array(parsedData.length).fill(true));
  };

  useEffect(() => {
    if (session) getData();
  }, [session]);

  const selectedBasketCourse = async (BasketstubCode: string) => {
    const response = await getBasketData({ BasketstubCode :BasketstubCode});
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setSelectedBasket(parsedData);
  };


  
  const uniqueTerms = Array.from(new Set(getScheme.map((item) => item.pTerm)));

  const handleClick = (index: number) => {
    setCollapsible((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  const filteredTerms =
    selectTermId === "All"
      ? uniqueTerms
      : uniqueTerms.filter((pTerm) => pTerm === selectTermId);

  return (
    <CardContainer>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, textAlign: "center", width: "100%" }}
          >
            {" "}
            📊 Graph
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 12, lg: 6 }}>
              <Graph />
            </Grid>
            <Grid size={{ xs: 12, md: 12, lg: 6 }}>
              <CreditGraph />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>
      <br />
      {/* Term Selection Buttons */}
      <CardContainer>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          flexWrap="wrap"
          sx={{ width: "100%", gap: 1 }}
        >
          <Stack
            direction="row"
            alignItems="center"
            flexWrap="wrap"
            sx={{ gap: 2, rowGap: { xs: 1, sm: 1 } }}
          >
            <Button
              variant={selectTermId === "All" ? "contained" : "outlined"}
              startIcon={<IconCategory size={18} />}
              onClick={() => setSelectTermId("All")}
            >
              All
            </Button>
            <Divider orientation="vertical" flexItem />
            {uniqueTerms.map((term, index) => (
              <Button
                key={index}
                variant={selectTermId === term ? "contained" : "outlined"}
                startIcon={<IconBook size={18} />}
                onClick={() => setSelectTermId(term)}
              >
                Term {term}
              </Button>
            ))}
          </Stack>
          <Button
            variant="contained"
            color="primary"
            startIcon={<IconDownload size={18} />}
            sx={{ mt: { xs: 2, sm: 0 } }}
          >
            Download Scheme
          </Button>
        </Stack>
      </CardContainer>

      <br />

      {/* Scheme Data by Term */}
      <CardContainer>
        {filteredTerms.map((pTerm, index) => (
          <Box
            key={index}
            sx={{ borderBottom: `3px solid ${theme.palette.primary.main}` }}
            p={1}
            mb={2}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              onClick={() => handleClick(index)}
              sx={{ cursor: "pointer" }}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="center"
                spacing={1}
                sx={{
                  bgcolor: collapsible[index] ? "primary.main" : "transparent",
                  borderRadius: 1,
                  transition: "0.3s",
                  width: collapsible[index]
                    ? { xs: "auto", md: "20%" }
                    : "auto",
                  color: collapsible[index] ? "#fff" : "inherit",
                  px: 2,
                  py: 1,
                }}
              >
                <IconBook size={20} style={{ verticalAlign: "middle" }} />
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: "bold",
                    lineHeight: 1.2,
                    display: "flex",
                    alignItems: collapsible[index] ? "center" : "start",
                  }}
                >
                  Term {pTerm}
                </Typography>
              </Stack>
              <IconButton>
                {collapsible[index] ? <IconChevronUp /> : <IconChevronDown />}
              </IconButton>
            </Stack>
            <Collapse in={collapsible[index]}>
              <Grid container spacing={3} mt={2} mb={2}>
                {getScheme
                  .filter((course) => course.pTerm === pTerm)
                  .map((course, i) => (
                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={i}>
                      <Card
                        sx={{
                          transition: "0.3s",
                          "&:hover": { boxShadow: 15 },
                        }}
                      >
                        <Stack
                          direction={{ xs: "column", sm: "row" }}
                          alignItems={"center"}
                          spacing={2}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: 50,
                              height: 50,
                              borderRadius: "50%",
                              backgroundImage: getRandomGradient(),
                            }}
                          >
                            <IconBook size={20} />
                          </Box>
                          {course.courseTitle !== "" && (
                            <Typography
                              variant="subtitle2"
                              sx={{ mt: 1, fontWeight: "bold" }}
                            >
                              {course.isBasket
                                ? `${course.courseType} _ Basket`
                                : course.courseCode_Basket !== ""
                                ? `Course Code : ${course.courseCode_Basket}`
                                : `${course.courseType} _ Basket`}
                            </Typography>
                          )}
                        </Stack>
                        {(course.isBasket
                          ? course.courseTitle
                          : course.stubCode) && (
                          <Typography
                            variant="subtitle2"
                            sx={{ mt: 1, fontWeight: "bold" }}
                          >
                            {course.isBasket ? "Basket :" : "Course Title :"}{" "}
                            {course.isBasket
                              ? course.courseTitle
                              : course.courseTitle}
                          </Typography>
                        )}
                        <Divider sx={{ my: 1 }} />
                        <Stack
                          direction="row"
                          spacing={2}
                          mb={1}
                          flexWrap="wrap"
                        >
                          <Chip
                            size="small"
                            label={
                              <span>
                                L: <b>{course.l}</b>
                              </span>
                            }
                          />
                          <Chip
                            size="small"
                            label={
                              <span>
                                T: <b>{course.t}</b>
                              </span>
                            }
                          />
                          <Chip
                            size="small"
                            label={
                              <span>
                                P: <b>{course.p}</b>
                              </span>
                            }
                          />
                        </Stack>
                        {!course.isBasket && (
                          <Stack
                            direction="row"
                            spacing={1}
                            mb={1}
                            flexWrap="wrap"
                          >
                            <Chip
                              label={`Credits: ${course.credit}`}
                              size="small"
                            />
                          </Stack>
                        )}
                        <Stack
                          direction="row"
                          sx={{ marginTop: !course.isBasket ? 4 : 4 }}
                          onClick={() => selectedBasketCourse(course.stubCode)}
                          justifyContent="flex-end"
                        >
                          {course.isBasket && (
                            <Button
                              size="small"
                              variant="contained"
                              onClick={() => {
                                setOpenDialog(true);
                              }}
                            >
                              View Basket Courses
                            </Button>
                          )}
                        </Stack>
                      </Card>
                    </Grid>
                  ))}
              </Grid>
            </Collapse>
          </Box>
        ))}
        <CustomWidthDialog
          open={openDialog}
          maxWidth={"lg"}
          title={"Basket Courses"}
          children={
            selectedBasket ? (
              <BasketScheme
                basket={selectedBasket}
                selectTermId={selectTermId}
                getGradient={getRandomGradient}
              />
            ) : null
          }
          closeDialog={(decision: boolean) => {
            setOpenDialog(decision);
          }}
        />
      </CardContainer>
    </CardContainer>
  );
};
export default Scheme;
