"use client";

import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Divider,
  Chip,
  TextField,
  InputAdornment,
} from "@mui/material";
import CardContainer from "../Templates/CardContainer";
import {
  School as SchoolIcon,
  Category as CategoryIcon,
  Description as DescriptionIcon,
  Assignment as AssignmentIcon,
  Science as ScienceIcon,
  Source as SourceIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import { SetStateAction, useEffect, useState } from "react";
import {
  ApprovedTopicInterface,
  DomainInterface,
  SchoolInteface,
} from "@/app/api/interfaces/academicaffair/OngoningProjectTopics/interface";
import { useSession } from "next-auth/react";
import {
  getDomainData,
  getSchoolData,
  getTopicData,
} from "@/app/actions/academicActions/OngoningProjectTopics";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";

const OngoningProjectTopics = () => {
  const [School, setSchool] = useState<SchoolInteface[]>([]);
  const [domain, setDomain] = useState<DomainInterface[]>([]);
  const [approved, setapproved] = useState<ApprovedTopicInterface[]>([]);
  const [selectedSchool, setSelectedSchool] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { data: session } = useSession();

  const getSchool = async () => {
    const response = await getSchoolData();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setSchool(parsedData);
  };

  useEffect(() => {
    if (session) getSchool();
  }, [session]);

  const getDomain = async (schoolId: string) => {
    const response = await getDomainData({ SchoolId: schoolId });
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setDomain(parsedData);
  };

  useEffect(() => {
    if (session && selectedSchool) {
      getDomain(selectedSchool);
    }
  }, [session, selectedSchool]);

  const getTopic = async (deptCode: string) => {
    const response = await getTopicData({ DomainCode: deptCode });
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(
      response.ApiData,
      splitValue[1]
    );
    const parsedData = JSON.parse(decryptedData);
    setapproved(parsedData);
  };

  useEffect(() => {
    if (session && selectedDomain) {
      getTopic(selectedDomain);
    }
  }, [session, selectedDomain]);

  const handleSchoolChange = (event: {
    target: { value: SetStateAction<string> };
  }) => {
    setSelectedSchool(event.target.value);
    setSelectedDomain("");
    setapproved([]);
  };

  const handleDomainChange = (event: {
    target: { value: SetStateAction<string> };
  }) => {
    setSelectedDomain(event.target.value);
  };

  const filteredTopics = approved.filter((topic) => {
    if (!searchQuery) return true;
    return topic.projectTopic
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
  });

  return (
    <CardContainer>
      <CardContainer>
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <SchoolIcon sx={{ color: "primary.main", mr: 1.5 }} />
          <Typography variant="h6" component="h2">
            School Dropdown
          </Typography>
        </Box>
        <FormControl fullWidth>
          <InputLabel id="school-select-label">Select School</InputLabel>
          <Select
            labelId="school-select-label"
            id="school-select"
            value={selectedSchool}
            label="Select School"
            onChange={handleSchoolChange}
          >
            <MenuItem value="">
              <em>-- Select a School --</em>
            </MenuItem>
            {School.map((school) => (
              <MenuItem key={school.school} value={school.schoolId}>
                {school.school}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </CardContainer>
      <br />
      {selectedSchool && (
        <CardContainer>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <CategoryIcon sx={{ color: "primary.main", mr: 1.5 }} />
            <Typography variant="h6" component="h2">
              Domain Dropdown
            </Typography>
          </Box>
          <FormControl fullWidth>
            <InputLabel id="domain-select-label">Select Domain</InputLabel>
            <Select
              labelId="domain-select-label"
              id="domain-select"
              value={selectedDomain}
              label="Select Domain"
              onChange={handleDomainChange}
            >
              <MenuItem value="">
                <em>-- Select Domain --</em>
              </MenuItem>
              {domain.map((domaindata) => (
                <MenuItem key={domaindata.deptCode} value={domaindata.deptCode}>
                  {domaindata.deptCode}: {domaindata.department}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </CardContainer>
      )}
      <br />

      {selectedDomain && approved.length > 0 && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Box sx={{ mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <DescriptionIcon sx={{ color: "primary.main", mr: 1.5 }} />
                <Typography variant="h6" component="h2">
                  List of Approved Topics
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {filteredTopics.length} of {approved.length} topics
              </Typography>
            </Box>

            {/* Search Field */}
            <TextField
              fullWidth
              placeholder="Search by topic name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2 }}
            />
          </Box>

          <Grid container spacing={3}>
            {filteredTopics.map((topic, index) => (
              <Grid size={{ xs: 12 }} key={index}>
                <Card variant="outlined" sx={{ bgcolor: "#fafafa" }}>
                  <CardContent>
                    <Typography
                      variant="h6"
                      component="h3"
                      gutterBottom
                      sx={{ color: "primary.main" }}
                    >
                      {topic.projectTopic}
                    </Typography>
                    <Divider sx={{ my: 2 }} />

                    {/* Short Description */}
                    <Box sx={{ mb: 2 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontWeight: 500, mb: 0.5 }}
                      >
                        Short Description:
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1.5 }}>
                        {topic.shortDescription}
                      </Typography>
                    </Box>

                    {/* Full Description */}
                    <Box sx={{ mb: 2 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontWeight: 500, mb: 0.5 }}
                      >
                        Description:
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1.5 }}>
                        {topic.description}
                      </Typography>
                    </Box>

                    {/* Area of Specialization */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 1.5,
                      }}
                    >
                      <ScienceIcon
                        sx={{
                          fontSize: 20,
                          color: "text.secondary",
                          mr: 1,
                        }}
                      />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontWeight: 500, mr: 1 }}
                      >
                        Area of Specialization:
                      </Typography>
                      <Chip
                        label={topic.areaOfSpecialization}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>

                    {/* Nature of Project */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 1.5,
                      }}
                    >
                      <AssignmentIcon
                        sx={{
                          fontSize: 20,
                          color: "text.secondary",
                          mr: 1,
                        }}
                      />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontWeight: 500, mr: 1 }}
                      >
                        Nature of Project:
                      </Typography>
                      <Chip
                        label={topic.natureOfProject}
                        size="small"
                        color="secondary"
                        variant="outlined"
                      />
                    </Box>

                    {/* Source of Topic */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <SourceIcon
                        sx={{
                          fontSize: 20,
                          color: "text.secondary",
                          mr: 1,
                        }}
                      />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontWeight: 500, mr: 1 }}
                      >
                        Source:
                      </Typography>
                      <Typography variant="body2">
                        {topic.sourceOfTheTopic}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* No results message */}
          {filteredTopics.length === 0 && searchQuery && (
            <Box sx={{ textAlign: "center", py: 6 }}>
              <SearchIcon
                sx={{ fontSize: 64, color: "text.disabled", mb: 2 }}
              />
              <Typography variant="body1" color="text.secondary">
                No topics found matching "{searchQuery}"
              </Typography>
            </Box>
          )}
        </Paper>
      )}

      {selectedDomain && approved.length === 0 && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Box sx={{ textAlign: "center", py: 6 }}>
            <DescriptionIcon
              sx={{ fontSize: 64, color: "text.disabled", mb: 2 }}
            />
            <Typography variant="body1" color="text.secondary">
              No approved topics found for this domain
            </Typography>
          </Box>
        </Paper>
      )}
    </CardContainer>
  );
};

export default OngoningProjectTopics;
