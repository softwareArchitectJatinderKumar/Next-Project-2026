"use client"
import {

  Typography,
  Divider,
  Box,
  RadioGroup,
  FormControl,
  FormControlLabel,
  Snackbar,
  Alert,
  Grid,


} from '@mui/material';
import https from "https";
import React, { useEffect, useMemo, useState } from 'react';

import AppCard from '../../shared/AppCard';
import CustomRadio from '../../forms/theme-elements/CustomRadio';
import { Icon } from "@iconify/react";
import DetailCard from './DetailCard';
import LPUNSSNCC from './LPUNSS';
import Local from './Local';
import { checkEnrollmenttypesAction, PostNSSStudentRegAction } from '@/app/actions/NSSActions/NSSStudentRegistration';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { useSelector } from 'react-redux';
import { ProfileState } from '@/store/store';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/utils/authOptions';
import { useRouter } from 'next/navigation';

export interface EnrolltypesDatatype {
  RegistrationNumber?: string;
  EnrolmentType?: string;
}

const NSSStudentRegistrationForm = () => {

  const { data: session } = useSession();
  const [enrolledTypes, setEnrolledTypes] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [openToast, setOpenToast] = useState(false);
  const router = useRouter();
  const initialState = {
    bloodGroup: "",
    reason: "",
    talent: "",
    experience: "",
    achievement: "",
    program: "",
    enrollmentType: ["LPU-NSS"],
    mobileno: "",
    email: ""

  };
  const [submitclick, setSubmitClick] = useState("0");
  const [finaldata, setFinaldata] = useState(initialState);
  const [loading, setLoading] = useState(true);  // Add loading state
  const allOptions = ["LPU-NSS", "LPU-NCC", "Local Engagement"];
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      paCountryName: string;
      paDistrictName: string;
      paCityName: any;
      name: string;
      aggrAttendance: number;
      studentEmail: any;
      studentMobile: number;
    }[];
  };

  useEffect(() => {
    const checkEnrollmenttypes = async () => {
      debugger;
      // const frontendUrl = window.location.href;
      if (!session?.user?.token) {
        //router.replace('https://ums.lpu.in/lpuums/');
        throw new Error("Token is undefined");
      }
      else {

        if (session?.user?.token) {
          const payload = {
            "routeKey": "academic.NSSStudentExistedtype",
            "method": "Post",
            "body": {

            },
            "IsFormData": false,
            "IsQueryString": false
          }


          if (!session?.user?.token) {
            throw new Error("Token is undefined");
          }
          let splitValue = session.user.token.split("NEXT2121ANG");

          const credentialsJson = JSON.stringify(payload);

          // Encrypt the data
          const { Data } = encryptData(credentialsJson, splitValue[1]);

          const response = await checkEnrollmenttypesAction(Data);
          //console.log('Response is', JSON.stringify(response));
          if (response.status === "success") {
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(
              response.ApiData,
              splitValue[1]
            );
            const parsedData = JSON.parse(decryptedData);
            //  console.log('Parsed Data is', JSON.stringify(parsedData));
            const extractedTypes = parsedData.map((item: { enrolmentType?: string }) => item.enrolmentType ?? "").filter(Boolean);
            // console.log('Extracted Types are', JSON.stringify(extractedTypes));
            setEnrolledTypes(extractedTypes);
            setLoading(false);
          }
        }
        else {
          console.log('Error fetching ');
        }
      }
    }
    if (session?.user?.token) {
      checkEnrollmenttypes();
    }
  }, [session]);

  useEffect(() => {
    // find the first option that is not in enrolledTypes
    const availableOption = allOptions.find(opt =>
      !enrolledTypes.some(type => type.includes(opt))
    );

    if (availableOption) {
      setSelectedType(availableOption);
    } else {
      setSelectedType(""); // nothing selectable (all registered)
    }
  }, [enrolledTypes]);

  useEffect(() => {

    const PostNSSStudentReg = async () => {

      const splitValue1 = String(session?.user?.token).split("NEXT2121ANG");
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const payload = {
        "routeKey": "academic.NSSStudentReg",
        "method": "Post",
        // "body": {
        //       data: finaldata, 
        // },
        "body": finaldata,
        "IsFormData": false,
        "IsQueryString": false
      }
      //  const credentialsJson = JSON.stringify(finaldata);
      const credentialsJson = JSON.stringify(payload);
      //console.log(JSON.stringify(finaldata));
      const { Data } = encryptData(credentialsJson, splitValue1[1]);

      const response = await PostNSSStudentRegAction(Data);
      //console.log(response);
      if (response.status === "success") {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
        // console.log(parsedData);
        setStatus(parsedData[0].message);
        setOpenToast(true);
        setFinaldata(initialState);
        //  router.refresh();

      }
      else {
        console.log('Error fetching ');
      }

    }

    if (finaldata != initialState && submitclick == "1") {

      PostNSSStudentReg();
      setSubmitClick("0");
    }


  }, [finaldata]);


  //const [selectedType, setSelectedType] = useState<string>("LPU-NSS");
  const [selectedType, setSelectedType] = useState<string>("");
  const [stats, setStats] = useState(
    {
      subtitle: "Basic Detail",
      icon: "/images/Homepageimage/top-info-shape.png",
      iconsm: <Icon icon="carbon:event" width="30" height="30" />,
    },
  );



  const handleTypeSelection = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedType(event.target.value);
    const selectedValue = event.target.value;
    setFinaldata(initialState);
    setFinaldata((prev) => ({
      ...prev,
      ["enrollmentType"]: [selectedValue],
      ["mobileno"]: profilee.profileData[0]?.studentMobile.toString(),
      ["email"]: profilee.profileData[0]?.studentEmail,
    }));
    setSubmitClick("0");
  };

  const handleCloseToast = () => {
    setOpenToast(false);
    router.refresh();
  };

  const handleFormSubmit = (formData: any) => {
    setFinaldata(formData);
    setFinaldata((prev) => ({
      ...prev,
      ["enrollmentType"]: Array.isArray(selectedType) ? selectedType[0] : selectedType,
      ["mobileno"]: profilee.profileData[0]?.studentMobile.toString(),
      ["email"]: profilee.profileData[0]?.studentEmail,
    }));
    setSubmitClick("1");
  };

  if (loading) {
    return <> </>;
  }

  return (
    <AppCard>
      <Box m={5} width='95%'>


        <Snackbar
          open={openToast}
          autoHideDuration={5000}
          onClose={handleCloseToast}
          anchorOrigin={{
            vertical: 'top', // Position at the top
            horizontal: 'right', // Position at the right
          }}
          sx={{ zIndex: 1300 }} // Ensure it overlays other components
        >
          <Alert onClose={handleCloseToast} severity="success" sx={{
            width: '100%',
            fontSize: '0.9rem', // Larger text size
            padding: '16px 24px', // Adjust padding to make it larger
            borderRadius: '8px', // Optional, rounded corners
          }}>
            {status}

          </Alert>
        </Snackbar>


        <Typography variant="h6" mb={3}>
          Select Area of Application
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ sm: 6, xs: 12 }}>
            <RadioGroup aria-label="gender" defaultValue="LPU-NSS" name="radio-buttons-group" value={selectedType} onChange={handleTypeSelection}>
              <Grid container>
                <Grid size={{ sm: 4, xs: 12, lg: 4 }}>
                  <FormControl component="fieldset">
                    {(() => {
                      const isDisabled = enrolledTypes.some(type => type.includes("NSS"));
                      return (
                        <FormControlLabel
                          value="LPU-NSS"
                          control={<CustomRadio />}
                          label={`LPU-NSS ${isDisabled ? " (Already Registered)" : ""}`}
                          disabled={isDisabled}
                        />
                      );
                    })()}
                  </FormControl>

                </Grid>
                <Grid size={{ sm: 4, xs: 12, lg: 4 }} >
                  <FormControl component="fieldset">
                    {(() => {
                      const isDisabled = enrolledTypes.some(type => type.includes("NCC"));
                      return (
                        <FormControlLabel
                          value="LPU-NCC"
                          control={<CustomRadio />}
                          label={`LPU-NCC ${isDisabled ? " (Already Registered)" : ""}`}
                          disabled={isDisabled}
                        />
                      );
                    })()}
                  </FormControl>
                </Grid>
                <Grid size={{ sm: 4, xs: 12, lg: 4 }} >
                  <FormControl component="fieldset">
                    {(() => {
                      const isDisabled = enrolledTypes.some(type => type.includes("Local"));
                      return (
                        <FormControlLabel
                          value="Local Engagement"
                          control={<CustomRadio />}
                          label={`Local Engagement ${isDisabled ? " (Already Registered)" : ""}`}
                          disabled={isDisabled}
                        />
                      );
                    })()}
                  </FormControl>
                </Grid>
              </Grid>
            </RadioGroup>
          </Grid>

          <Grid size={{ sm: 12, xs: 12 }} >
            <DetailCard />
          </Grid>

          <Grid size={{ sm: 12, xs: 12 }}>
            <Divider sx={{ mx: '-24px' }} />
            <Typography variant="h6" mt={2}>
              {selectedType != "" ? "Detail" : ""}
            </Typography>
          </Grid>
          {(selectedType == "LPU-NSS" && !enrolledTypes.some(type => type.includes("NSS"))) ? <LPUNSSNCC onSubmit={handleFormSubmit} reason="Why do you want to become a NSS Volunteer?" experience="Any social experience in the past?" Enrolltypes={enrolledTypes} /> : ""}
          {(selectedType == "LPU-NCC" && !enrolledTypes.some(type => type.includes("NCC"))) ? <LPUNSSNCC onSubmit={handleFormSubmit} reason="Why do you want to become a NCC Volunteer?" experience="Any NCC certificate('A' or 'B') in the past?" Enrolltypes={enrolledTypes} /> : ""}
          {(selectedType == "Local Engagement" && !enrolledTypes.some(type => type.includes("Local"))) ? <Local onSubmit={handleFormSubmit} /> : ""}

        </Grid>
      </Box>
    </AppCard>
  );
};

export default NSSStudentRegistrationForm;
