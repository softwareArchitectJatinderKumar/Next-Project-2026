"use client";
import CloseIcon from "@mui/icons-material/Close";
import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Box,
  Stepper,
  Step,
  Tooltip,
  StepLabel,
  StepContent,
  Paper,
  Typography,
  useTheme,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  styled,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CardContent,
  Card,
  useMediaQuery,
} from "@mui/material";
import { IconBook, IconBuildings, IconX } from "@tabler/icons-react";
import { PieChart } from "@mui/x-charts/PieChart";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import { useDrawingArea } from "@mui/x-charts";

interface PopupProps {
  open: boolean;
  handleClose: () => void;
  title: string;
}

interface Unit {
  name: string;
  details: string;
  CourseOutcome: string;
  status: "complete" | "incomplete";
}
const accordionItems = [
  "Book References",
  "LTP Week Distribution",
  "Detailed Plan of Lecture",
  "Schema of CA",
  "Details of Academic Task",
  "Details Plan of Practical",
];

const units: Unit[] = [
  {
    name: "Unit I: Database System Concepts and Architecture",
    details: "Data Models, Schemas, and Instances – Three-Schema Architecture...",
    CourseOutcome: "CO1:discuss  the various approaches towards solving a particular problem using the C language constructs",
    status: "complete",
  },
  {
    name: "Unit II: Data Modeling Using the Entity–Relationship (ER) Model",
    details: "Entity Types, Entity Sets, Attributes, and Keys...",
    CourseOutcome: "CO2:apply logic building skills to solve different problems using C constructs irrespective of the compilers",
    status: "complete",
  },
  {
    name: "Unit III: Relational Model and Relational Algebra",
    details: "Relational Model Concepts – Relational Algebra Operations...",
    CourseOutcome: "CO3:employ the process of code reuse by forming a custom library of one’s own functions",
    status: "complete",
  },
  {
    name: "Unit IV: SQL",
    details: "Overview of SQL – SQL Data Definition and Data Types...",
    CourseOutcome: "CO4:complete  the understanding and usage of one of the building blocks of data structures namely pointers",
    status: "incomplete",
  },
  {
    name: "Unit V: Normalization",
    details: "Functional Dependencies – Normal Forms – BCNF – 4NF...",
    CourseOutcome: "CO5:categorize the theoretical knowledge and insights gained thus far to formulate working code",
    status: "incomplete",
  },
];

const IpAndSyllabus: React.FC<PopupProps> = ({ open, handleClose, title }) => {
  const descriptionElementRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const secondary = theme.palette.secondary.main;
  const errorColor = theme.palette.error.main;

  useEffect(() => {
    if (open && descriptionElementRef.current) {
      descriptionElementRef.current.focus();
    }
  }, [open]);




  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="scroll-dialog-title"
      PaperProps={{ sx: { width: { xs: "100%", lg: "75%" }, height: "90%" } }}
      maxWidth="lg"
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {title}
        <IconButton
          aria-label="close"
          color="primary"
          size="small"
          sx={{ p: 0.5, ml: "auto" }}
          onClick={() => handleClose()}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <Scrollbar sx={{ height: "85%" }}>
        <DialogContent dividers sx={{ px: { xs: 2, md: 6 }, py: 3 }}>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
            }}
          >
            {/* Stepper Section */}
            <Box
              sx={{
                flex: 1,
                maxHeight: "60vh",
                overflowY: "auto",
              }}
            >
              <Stepper activeStep={activeStep} orientation="vertical">
                {units.map((unit, index) => (
                  <Step
                    key={unit.name}
                    completed={unit.status === "complete"}
                    onClick={() => setActiveStep(index)}
                    sx={{ cursor: "pointer" }}
                  >
                    {/* <Tooltip title={unit.details} arrow>
              <StepLabel>{unit.name}</StepLabel>
            </Tooltip> */}
                    <Tooltip
                      arrow
                      title={
                        <Box>
                          <Typography variant="body2" fontWeight="bold">
                            Description:
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            {unit.details}
                          </Typography>
                          <Typography variant="body2" fontWeight="bold">
                            Course Outcome:
                          </Typography>
                          <Typography variant="body2">{unit.CourseOutcome}</Typography>
                        </Box>
                      }
                      componentsProps={{
                        tooltip: {
                          sx: {
                            bgcolor: "#e0e0e0",
                            color: "black",
                            fontSize: "0.85rem",
                            boxShadow: 2,
                            maxWidth: 600,
                            whiteSpace: "normal",
                          },
                        },
                        arrow: {
                          sx: {
                            color: "#e0e0e0",
                          },
                        },
                      }}
                    >
                      <StepLabel>{unit.name}</StepLabel>
                    </Tooltip>


                    <StepContent>
                      <Typography variant="body2" color="text.secondary">
                        {unit.details}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {unit.CourseOutcome}
                      </Typography>
                    </StepContent>
                  </Step>
                ))}
              </Stepper>

              {activeStep === units.length && (
                <Paper square elevation={0} sx={{ p: 3 }}>
                  <Typography>All units completed.</Typography>
                </Paper>
              )}
            </Box>

            {/* Pie Chart Section */}
            <Box
              sx={{
                // flex: 1,
                // display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box sx={{ gap: 3, display: "flex" }}>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Typography>L</Typography>
                  <Chip label={12} sx={{ color: theme.palette.error.main, bgcolor: theme.palette.error.light, border: "1px solid" }} size="medium" />
                </Box>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Typography>T</Typography>
                  <Chip label={10} sx={{ color: theme.palette.error.main, bgcolor: theme.palette.error.light, border: "1px solid" }} size="medium" />
                </Box>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Typography>P</Typography>
                  <Chip label={5} sx={{ color: theme.palette.error.main, bgcolor: theme.palette.error.light, border: "1px solid" }} size="medium" />
                </Box>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Typography>Credit</Typography>
                  <Chip label={4} sx={{ color: theme.palette.error.main, bgcolor: theme.palette.error.light, border: "1px solid" }} size="medium" />
                </Box>

              </Box>
              <Box mt={5}>
                <PieChart
                  series={[
                    {
                      data: [
                        { id: 0, value: 5, label: "ATT:5%", color: primary },
                        { id: 1, value: 25, label: "CA:25%", color: secondary },
                        { id: 2, value: 30, label: "MTT:30%", color: errorColor },
                        { id: 3, value: 50, label: "ETT:50%", color: "#FFB74D" },
                      ],
                    },
                  ]}
                  width={200}
                  height={200}
                />
              </Box>
            </Box>
          </Box>



          <Box mt={3}>
            {accordionItems.map((title) => (
              <Accordion key={title} sx={{ mb: 2 }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography
                    variant="h6"
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <IconBook
 size={16} />
                    {title}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails>
                  <Scrollbar sx={{ maxHeight: 300 }}>
                    {renderAccordionDetails(title)}
                  </Scrollbar>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>

        </DialogContent>
      </Scrollbar>
<Box sx={{mb:1}}>
      <DialogActions>
        <Button color="primary" onClick={handleClose} >
          Close
        </Button>
      </DialogActions>
      </Box>
    </Dialog>
  );
};

export default IpAndSyllabus;




const renderAccordionDetails = (title: string) => {
   const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
const courseResources = {
  textbooks: [
    {
      srNo: "T-1",
      title: "BIOSENSORS AND BIOELECTRONICS",
      authors: ["D.D. REDDY", "D.M. RAO", "D.V.R.S. GOPAL", "K.S. SASTRY", "O.M. HUSSAIN"],
      publisher: "I. K. INTERNATIONAL PUBLISHING HOUSE"
    }
  ],
  referenceBooks: [
    {
      srNo: "R-1",
      title: "BIOMEDICAL SENSORS: FUNDAMENTALS AND APPLICATIONS",
      authors: ["HARRY N. NORTON"],
      publisher: "NOYES PUBLICATIONS"
    }
  ],
  relevantWebsites: [
    {
      srNo: "RW-1",
      url: "https://www.electronicsub.org/different-types-sensors/",
      feature: "Types of sensors"
    },
    {
      srNo: "RW-2",
      url: "https://www.electrical4u.com/characteristics-of-sensors/",
      feature: "Characteristics of sensors"
    },
    {
      srNo: "RW-3",
      url: "https://www.nanosensors.com/",
      feature: "Nanosensors"
    },
    {
      srNo: "RW-4",
      url: "https://en.wikipedia.org/wiki/Biochip",
      feature: "Biochip"
    },
    {
      srNo: "RW-5",
      url: "http://file.scirp.org/Html/3-2490019_35377.htm",
      feature: "Microbial sensor"
    },
    {
      srNo: "RW-6",
      url: "http://sensorsandsystems.com/biosensors-for-environmental-monitoring/",
      feature: "Biosensor for environment"
    }
  ],
  audioVisualAids: [
    {
      srNo: "AV-1",
      url: "https://www.youtube.com/watch?v=e43CPkw-2uY",
      feature: "Biochip"
    }
  ]
};


  const data = [
    { value: 15, label: 'Before MTT', color: '#5D87FF' },
    { value: 10, label: 'After MTT', color: '#0074BA' },
    { value: 5, label: 'Spill Over', color: '#01C0C8' },

  ];

  const size = {
    width: 400,
    height: 200,
  };

  const StyledText = styled('text')(({ theme }) => ({
    fill: theme.palette.text.primary,
    textAnchor: 'middle',
    dominantBaseline: 'central',
    fontSize: 20,
  }));

  function PieCenterLabel({ children }: any) {
    const { width, height, left, top } = useDrawingArea();
    return (
      <StyledText x={left + width / 2} y={top + height / 2}>
        {children}
      </StyledText>
    );
  }

const lecturePlan = [
  {
    week: 1,
    lectures: [
      {
        lectureNumber: 1,
        topic: "Basic functional blocks of a computer",
        subTopic: "Control unit",
        reference: "T-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand the basics of computer architecture",
        tools: "Demonstration with powerpoint presentation",
        examples: "Some real life examples will be discussed"
      },
      {
        lectureNumber: 2,
        topic: "Basic functional blocks of a computer",
        subTopic: "Instruction set architecture of a CPU - registers",
        reference: "T-1, R-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand ISA and its importance",
        tools: "Understanding ISA and its importance",
        examples: ""
      },
      {
        lectureNumber: 3,
        topic: "Basic functional blocks of a computer",
        subTopic: "Instruction execution cycle, RTL interpretation of instructions",
        reference: "T-1, R-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand ISA and its importance",
        tools: "ppt",
        examples: ""
      }
    ]
  },
  {
    week: 2,
    lectures: [
      {
        lectureNumber: 4,
        topic: "Basic functional blocks of a computer",
        subTopic: "Addressing modes, Case study - instruction sets of some common CPUs",
        reference: "T-1, R-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will gain knowledge of different addressing techniques",
        tools: "ppt",
        examples: ""
      },
      {
        lectureNumber: 5,
        topic: "Data representation",
        subTopic: "Signed number representation, fixed and floating point representations",
        reference: "T-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand signed number representation and fixed and floating point representations",
        tools: "ppt",
        examples: "Practicing number system representation"
      },
      {
        lectureNumber: 6,
        topic: "Data representation",
        subTopic: "Signed number representation, fixed and floating point representations",
        reference: "T-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand signed number representation and fixed and floating point representations",
        tools: "ppt",
        examples: "Practicing number system representation"
      }
    ]
  },
  {
    week: 3,
    lectures: [
      {
        lectureNumber: 7,
        topic: "Data representation",
        subTopic: "Character representation",
        reference: "T-1, R-2",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand signed number representation and fixed and floating point representations",
        tools: "ppt",
        examples: "Practicing number system representation"
      },
      {
        lectureNumber: 8,
        topic: "Data representation",
        subTopic: "Computer arithmetic - integer addition and subtraction, ripple carry adder, carry look-ahead adder, floating point arithmetic",
        reference: "T-1, R-2",
        source:"",
        lecturediscriptiop:"",
        learningOutcome: "Student will learn about basic computer arithmetic operation",
        tools: "ppt",
        examples: "practicing problems based on arithmetic operations"
      },
      {
        lectureNumber: 9,
        topic: "Data representation",
        subTopic: "Computer arithmetic - integer addition and subtraction, ripple carry adder, carry look-ahead adder, floating point arithmetic",
        reference: "T-1, R-2",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will learn about basic computer arithmetic operation",
        tools: "ppt",
        examples: "practicing problems based on arithmetic operations"
      }
    ]
  },
  {
    week: 4,
    lectures: [
      {
        lectureNumber: 10,
        topic: "Data representation",
        subTopic: "Multiplication - shift-and-add, Booth multiplier, carry save multiplier",
        reference: "T-1, R-2",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand the concept of multiplication",
        tools: "ppt",
        examples: "practicing problems based on multiplication operations"
      },
      {
        lectureNumber: 11,
        topic: "Data representation",
        subTopic: "Multiplication - shift-and-add, Booth multiplier, carry save multiplier",
        reference: "T-1, R-2",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand the concept of multiplication",
        tools: "ppt",
        examples: "practicing problems based on multiplication operations"
      }
    ]
  },
  {
    week: 5,
    lectures: [
      {
        lectureNumber: 12,
        topic: "Data representation",
        subTopic: "Division - non-restoring and restoring techniques",
        reference: "T-1, R-2",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand the Division operations",
        tools: "Student will be able to understand the concept of division",
        examples: "practicing problems based on division operations"
      },
      {
        lectureNumber: 14,
        topic: "CPU control unit design",
        subTopic: "Hardwired and micro-programmed design approaches",
        reference: "T-1, R-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand the concept of hardwired and micro-programmed design approaches",
        tools: "ppt",
        examples: ""
      },
      {
        lectureNumber: 15,
        topic: "CPU control unit design",
        subTopic: "Hardwired and micro-programmed design approaches",
        reference: "T-1, R-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand the concept of hardwired and micro-programmed design approaches",
        tools: "ppt",
        examples: "case study"
      }
    ]
  },
  {
    week: 6,
    lectures: [
      {
        lectureNumber: 16,
        topic: "CPU control unit design",
        subTopic: "Case study - design of a simple hypothetical CPU",
        reference: "T-1, R-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand the design of a simple hypothetical CPU through a case study",
        tools: "ppt",
        examples: "case study"
      }
    ]
  },
  {
    week: 7,
    lectures: [
      {
        lectureNumber: 17,
        topic: "Memory system design",
        subTopic: "Semiconductor memory technologies",
        reference: "T-1, R-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will learn about semiconductor memory technologies",
        tools: "ppt",
        examples: "case study"
      },
      {
        lectureNumber: 19,
        topic: "Memory system design",
        subTopic: "Memory organization",
        reference: "T-1, R-1",
        source:"",
        lecturediscription:"",
        learningOutcome: "Student will be able to understand the memory organization of computer",
        tools: "ppt",
        examples: "case study"
      }
    ]
  },
  
  { week: 8, note: "Spill Over" },
  { week: 9, note: "Spill Over" },
  { week: 10, note: "Spill Over" },
  { week: 11, note: "Spill Over" },
  { week: 12, note: "Spill Over" },
  { week: 13, note: "Spill Over" },
  { week: 14, note: "Spill Over" },

  { week: 15, note: "Mid Term" },
  { week: 16, note: "Mid Term" },
  { week: 17, note: "Mid Term" },
  { week: 18, note: "Mid Term" },
  { week: 19, note: "Mid Term" },
  { week: 20, note: "Mid Term" },

  { week: 21, note: "Spill Over" },
  { week: 22, note: "Spill Over" }
];

  const cadata = [
    { value: 50, label: 'CAA', color: '#5D87FF' },
    { value: 50, label: 'Assignment', color: '#0074BA' },
 

  ];

  const academicTasks = [
  {id:1,
    academicTask: "Assignment",
    objective: "To assess the learning ability of the students on topics; Biochip and Biosensor for environment",
    detail: "For the assessment three questions will be given, each question carry equal marks, distribution of the marks given as below.\n05- marks definition and background, 05- marks concept, 05- marks writing skills, 05- marks working principles and operations, 05 marks applications, 05 marks recent advancement",
    nature: "Individual",
    mode: "Offline",
    marks: 30,
    allotmentWeek: "10 / 12"
  },
  {
    id:2,
    academicTask: "Test",
    objective: "To check the problem solving ability of students",
    detail: "For the assessment three questions will be given, each question carry equal marks, distribution of the marks given as below.\n05- marks definition and background, 05- marks concept, 05- marks writing skills, 05- marks working principles and operations, 05 marks applications, 05 marks recent advancement",
    nature: "Individual",
    mode: "Offline",
    marks: 30,
    allotmentWeek: "3 / 4"
  }
];



  switch (title) {
    case "Book References":
      return (
       <Box p={2}>
      {/* TEXTBOOKS */}
      <Typography variant="h6" gutterBottom>
        TextBooks
      </Typography>
      {isMobile ? (
        <Box>
          {courseResources.textbooks.map((book) => (
            <Card key={book.srNo} sx={{ mb: 2 }}>
              {/* <CardContent> */}
                <Typography variant="subtitle2">Sr No: {book.srNo}</Typography>
                <Typography variant="body1"><strong>Title:</strong> {book.title}</Typography>
                <Typography><strong>Author(s):</strong> {book.authors.join(", ")}</Typography>
                <Typography><strong>Publisher:</strong> {book.publisher}</Typography>
              {/* </CardContent> */}
            </Card>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ mb: 4 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Sr No</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Author(s)</TableCell>
                <TableCell>Publisher Name</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {courseResources.textbooks.map((book) => (
                <TableRow key={book.srNo}>
                  <TableCell>{book.srNo}</TableCell>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.authors.join(", ")}</TableCell>
                  <TableCell>{book.publisher}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* REFERENCE BOOKS */}
      <Typography variant="h6" gutterBottom>
        Reference Books
      </Typography>
      {isMobile ? (
        <Box>
          {courseResources.referenceBooks.map((book) => (
            <Card key={book.srNo} sx={{ mb: 2 }}>
              {/* <CardContent> */}
                <Typography variant="subtitle2">Sr No: {book.srNo}</Typography>
                <Typography variant="body1"><strong>Title:</strong> {book.title}</Typography>
                <Typography><strong>Author(s):</strong> {book.authors.join(", ")}</Typography>
                <Typography><strong>Publisher:</strong> {book.publisher}</Typography>
              {/* </CardContent> */}
            </Card>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ mb: 4 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Sr No</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Author(s)</TableCell>
                <TableCell>Publisher Name</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {courseResources.referenceBooks.map((book) => (
                <TableRow key={book.srNo}>
                  <TableCell>{book.srNo}</TableCell>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.authors.join(", ")}</TableCell>
                  <TableCell>{book.publisher}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* RELEVANT WEBSITES */}
      <Typography variant="h6" gutterBottom>
        Relevant Websites
      </Typography>
      {isMobile ? (
        <Box>
          {courseResources.relevantWebsites.map((site) => (
            <Card key={site.srNo} sx={{ mb: 2 }}>
              {/* <CardContent> */}
                <Typography variant="subtitle2">Sr No: {site.srNo}</Typography>
                <Typography>
                  <strong>URL:</strong>{" "}
                  <a href={site.url} target="_blank" rel="noopener noreferrer">
                    {site.url}
                  </a>
                </Typography>
                <Typography><strong>Feature:</strong> {site.feature}</Typography>
              {/* </CardContent> */}
            </Card>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Sr No</TableCell>
                <TableCell>Web Address</TableCell>
                <TableCell>Salient Features</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {courseResources.relevantWebsites.map((site) => (
                <TableRow key={site.srNo}>
                  <TableCell>{site.srNo}</TableCell>
                  <TableCell>
                    <a href={site.url} target="_blank" rel="noopener noreferrer">
                      {site.url}
                    </a>
                  </TableCell>
                  <TableCell>{site.feature}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
      );

    case "LTP Week Distribution":
      return (
        <PieChart series={[{ data, innerRadius: 80 }]} {...size}>
          <PieCenterLabel>LTP Weeks</PieCenterLabel>
        </PieChart>
      );

    case "Detailed Plan of Lecture":
      return (
          <Box p={2}>
      {isMobile ? (
        // MOBILE VIEW (Card layout)
        <>
          {lecturePlan.map((weekItem, index) => (
            <Box key={index} mb={2}>
              {weekItem.lectures ? (
                weekItem.lectures.map((lec, idx) => (
                  <Card key={idx} variant="outlined">
                    {/* <CardContent> */}
                      <Typography variant="h6" gutterBottom>
                        Week {weekItem.week} - Lecture {lec.lectureNumber}
                      </Typography>
                      <Typography><strong>Topic:</strong> {lec.topic}</Typography>
                      <Typography><strong>Sub-topic:</strong> {lec.subTopic}</Typography>
                      <Typography><strong>Reference:</strong> {lec.reference}</Typography>
                      <Typography><strong>Source:</strong> {lec.source}</Typography>
                      <Typography><strong>Lecturediscription:</strong> {lec.lecturediscription}</Typography>
                      <Typography><strong>Learning Outcome:</strong> {lec.learningOutcome}</Typography>
                      <Typography><strong>Tools:</strong> {lec.tools}</Typography>
                      <Typography><strong>Examples:</strong> {lec.examples}</Typography>
                    {/* </CardContent> */}
                  </Card>
                ))
              ) : (
                <Card variant="outlined" sx={{ backgroundColor: "#f5f5f5" }}>
                  {/* <CardContent> */}
                    <Typography variant="h6">
                      Week {weekItem.week}: {weekItem.note}
                    </Typography>
                  {/* </CardContent> */}
                </Card>
              )}
            </Box>
          ))}
        </>
      ) : (
        // DESKTOP VIEW (Table layout)
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Week</TableCell>
                <TableCell>Lecture No.</TableCell>
                <TableCell>Topic</TableCell>
                <TableCell>Sub-topic</TableCell>
                <TableCell>Reference</TableCell>
                <TableCell>Source</TableCell>
                <TableCell>Lecture-Description</TableCell>
                <TableCell>Learning Outcome</TableCell>
                <TableCell>Tools</TableCell>
                <TableCell>Examples</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {lecturePlan.map((weekItem, index) =>
                weekItem.lectures ? (
                  weekItem.lectures.map((lec, idx) => (
                    <TableRow key={`${index}-${idx}`}>
                      <TableCell>{weekItem.week}</TableCell>
                      <TableCell>{lec.lectureNumber}</TableCell>
                      <TableCell>{lec.topic}</TableCell>
                      <TableCell>{lec.subTopic}</TableCell>
                      <TableCell>{lec.reference}</TableCell>
                      <TableCell>{lec.source}</TableCell>
                      <TableCell>{lec.lecturediscription}</TableCell>
                      <TableCell>{lec.learningOutcome}</TableCell>
                      <TableCell>{lec.tools}</TableCell>
                      <TableCell>{lec.examples}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow key={index}>
                    <TableCell colSpan={10} sx={{ backgroundColor: "#f5f5f5" }}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        Week {weekItem.week}: {weekItem.note}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
      );

    case "Schema of CA":
      return (
        <PieChart series={[{ data: cadata, innerRadius: 80 }]} {...size}>
          <PieCenterLabel>CA Category</PieCenterLabel>
        </PieChart>
      );

    case "Details of Academic Task":
      return (
        <Box sx={{ p: 2, borderRadius: 2 }}>
         {isMobile ? (
        <Box>
          {academicTasks.map((item) => (
            <Card key={item.id} sx={{ mb: 2 }}>
              {/* <CardContent> */}
                <Typography variant="subtitle2">Sr No: {item.id}</Typography>
                <Typography variant="body1"><strong>AcademicTask:</strong> {item.academicTask}</Typography>
                <Typography><strong>Objective:</strong> {item.objective}</Typography>
                <Typography><strong>Details:</strong> {item.detail}</Typography>
                <Typography><strong>Nature:</strong> {item.nature}</Typography>
                <Typography><strong>Mode:</strong> {item.mode}</Typography>
                <Typography><strong>Marks:</strong> {item.marks}</Typography>
                <Typography><strong>AllotmentWeek:</strong> {item.allotmentWeek}</Typography>
              {/* </CardContent> */}
            </Card>
          ))}
        </Box>

      ) : (
        <TableContainer component={Paper} sx={{ mb: 4 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Sr No</TableCell>
                <TableCell>AcademicTask</TableCell>
                <TableCell>Objective</TableCell>
                <TableCell>Details</TableCell>
                 <TableCell>Nature</TableCell>
                  <TableCell>Mode</TableCell>
                   <TableCell>Marks</TableCell>
                    <TableCell>AllotmentWeek</TableCell>
                    
              </TableRow>
            </TableHead>
            <TableBody>
              {academicTasks.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.academicTask}</TableCell>
                  <TableCell>{item.objective}</TableCell>
                  <TableCell>{item.detail}</TableCell>
                  <TableCell>{item.nature}</TableCell>
                   <TableCell>{item.mode}</TableCell>
                   <TableCell>{item.marks}</TableCell>
                   <TableCell>{item.allotmentWeek}</TableCell>
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
        </Box>
      );

    case "Details Plan of Practical":
      return (
        <Box sx={{ p: 2, bgcolor: "#dcedc8", borderRadius: 2 }}>
          <Typography variant="body2">Lab 1: SQL Queries</Typography>
          <Typography variant="body2">Lab 2: ER to Relational Mapping</Typography>
          <Typography variant="body2">Lab 3: Normalization Exercises</Typography>
        </Box>
      );

    default:
      return (
        <Typography variant="body2" color="text.secondary">
          No details available.
        </Typography>
      );
  }
};


