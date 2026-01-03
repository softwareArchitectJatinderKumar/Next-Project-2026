"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Stack, Snackbar, IconButton } from "@mui/material";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { useSession } from "next-auth/react";
import CloseIcon from "@mui/icons-material/Close";
import { fetchAuthData } from "@/app/actions/placementCourseDeregistration/fetchAuthData";
import { fetchStatusAndTpcInfo } from "@/app/actions/placementCourseDeregistration/fetchStatusAndTpcInfo";

import OpenCloseStatus from "./OpenCloseStatus";
import PlacementDeregistrationNotAvailable from "./PlacementDeregistrationNotAvailable";
import PlacementDeregistrationRequest from "./PlacementDeregistrationRequest";
import PlacementDeregistrationStatus from "./PlacementDeregistrationStatus";
import TpcInformation from "./TpcInformation";
import DropdownContent from "./dropDownComponent";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import LoadingSkeleton from "./LoadingSkeleton";

const BCrumb = [
  { to: "/dashboard", title: "Home" },
  { title: "Placement Deregistration" },
];

type RequestStatus = {
  status: string;
  remarks: string;
  tcpUid: string;
  tcpName: string;
  tcpRoomNumber: string;
};

type AuthData = {
  isOpen: boolean;
  timesInMinutes: number;
  isElegible: boolean;
  isIntrested: boolean;
  isPlacementRegistered: boolean;
};

type SnackbarState = {
  show: boolean;
  message: string;
};

type LoadingState = {
  auth: boolean;
  status: boolean;
};

export default function PlacementCourseDeregistration() {
  const { data: session, status: sessionStatus } = useSession();

  // State management
  const [authData, setAuthData] = useState<AuthData | null>(null);
  const [statusInfo, setStatusInfo] = useState<RequestStatus | null>(null);
  const [snackBar, setSnackBar] = useState<SnackbarState>({
    show: false,
    message: "",
  });
  const [isInstructionRead, setInstructionRead] = useState(false);
  const [isDeregistered, setIsDeregistered] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [loading, setLoading] = useState<LoadingState>({
    auth: true,
    status: false,
  });

  // Memoized decryption function
  const decryptAndParse = useCallback(
    <T,>(apiData: unknown): T | null => {
    if(!session?.user.token)
        {
          throw new Error("Token is undefined");
        }

      try {
        const split = String(session.user.token).split("NEXT2121ANG");
        if (split.length < 2) {
          throw new Error("Invalid token format");
        }
        const decrypted = decryptDataforResponse(apiData, split[1]);
        return JSON.parse(decrypted) as T;
      } catch (error) {
        console.error("Decryption error:", error);
        return null;
      }
    },
    [session?.user?.token]
  );

  // Show snackbar helper
  const showSnackbar = useCallback((message: string) => {
    setSnackBar({ show: true, message });
  }, []);

  // 1️⃣ Fetch AUTH data
  useEffect(() => {
    const reloadFlag = localStorage.getItem("reload_once");
    if (sessionStatus !== "authenticated" && !reloadFlag) {
      localStorage.setItem("reload_once", "true");
      window.location.reload(); // will be removed when this app will work independently
      return;
    }

    if (sessionStatus === "authenticated") {
      localStorage.removeItem("reload_once");
    }

    let isMounted = true;

    const loadAuth = async () => {
      try {
        setLoading((prev) => ({ ...prev, auth: true }));
        const response = await fetchAuthData();
        debugger;

        if (!isMounted) return;

        if (response?.status === "success") {
          const parsed = decryptAndParse<AuthData[]>(response.ApiData);

          if (parsed?.[0]) {
            setAuthData(parsed[0]);
          } else {
            showSnackbar(
              "Failed to parse authentication data. Please try again."
            );
          }
        } else {
          showSnackbar(
            response?.message || "Failed to load authentication data"
          );
        }
      } catch (error) {
        if (isMounted) {
          console.error("Auth fetch error:", error);
          showSnackbar("An error occurred while loading data");
        }
      } finally {
        if (isMounted) {
          setLoading((prev) => ({ ...prev, auth: false }));
        }
      }
    };

    loadAuth();

    return () => {
      isMounted = false;
    };
  }, [sessionStatus, decryptAndParse, showSnackbar]);

  // 2️⃣ Fetch Status and TPC info (ONLY IF INTERFACE OPEN)
  useEffect(() => {
    if (sessionStatus !== "authenticated") return;
    if (!authData?.isOpen) return;

    let isMounted = true;

    const loadStatus = async () => {
      try {
        setLoading((prev) => ({ ...prev, status: true }));
        const response = await fetchStatusAndTpcInfo();

        if (!isMounted) return;

        if (response?.status === "success") {
          const parsed = decryptAndParse<RequestStatus[]>(response.ApiData);

          if (parsed?.[0]) {
            setStatusInfo(parsed[0]);
          } else {
            showSnackbar("Failed to parse status data. Please try again.");
          }
        } else {
          showSnackbar(
            response?.message || "Failed to load status information"
          );
        }
      } catch (error) {
        if (isMounted) {
          console.error("Status fetch error:", error);
          showSnackbar("An error occurred while loading status");
        }
      } finally {
        if (isMounted) {
          setLoading((prev) => ({ ...prev, status: false }));
        }
      }
    };

    loadStatus();

    return () => {
      isMounted = false;
    };
  }, [sessionStatus, authData?.isOpen, decryptAndParse, showSnackbar]);

  const handleCloseInterface = useCallback((value: boolean) => {
    setAuthData((prev) => (prev ? { ...prev, isOpen: value } : null));
  }, []);

  const handleCloseSnackbar = useCallback(() => {
    setSnackBar({ show: false, message: "" });
  }, []);

  // Loading state for auth
  if (loading.auth) {
    return (
      <Stack gap={2}>
        <LoadingSkeleton />
      </Stack>
    );
  }

  // No auth data after loading
  if (!authData) {
    return (
      <Stack gap={2}>
        <Breadcrumb title="Placement Course Deregistration" items={BCrumb} />
        <PlacementDeregistrationNotAvailable reason="Unable to load placement deregistration data. Please refresh the page." />
      </Stack>
    );
  }

  // Interface Closed → show ONLY status card
  if (!authData.isOpen) {
    return (
      <>
        <Breadcrumb title="Placement Course Deregistration" items={BCrumb} />
        <Stack gap={2}>
          <OpenCloseStatus
            isInterfaceOpen={authData}
            CloseInterface={handleCloseInterface}
          />
        </Stack>
      </>
    );
  }

  // Interface open - render main content
  const renderMainContent = () => {
    // 1. Not Eligible
    if (!authData.isElegible) {
      return (
        <PlacementDeregistrationNotAvailable reason="Dear Student, As per program scheme you are not applicable for De-Registration from Placement Courses." />
      );
    }

    // 2. Registered for Placement
    if (authData.isPlacementRegistered) {
      return (
        <Stack gap={2}>
          <PlacementDeregistrationNotAvailable reason="Since you have registered for placement services through your Placement registration portal, hence you are not eligible for de-registration from Placement courses through this interface. For more information, coordinate with your school TPC. The details of your school TPC is shown below." />
          {statusInfo && (
            <TpcInformation
              tpcInfo={{
                tcpUid: statusInfo.tcpUid,
                tcpName: statusInfo.tcpName,
                tcpRoomNumber: statusInfo.tcpRoomNumber,
              }}
            />
          )}
        </Stack>
      );
    }

    // 3. Already Deregistered
    if (!authData.isIntrested) {
      return (
        <Stack gap={2}>
          {statusInfo && (
            <>
              <PlacementDeregistrationStatus
                status={{
                  status: statusInfo.status,
                  remarks: statusInfo.remarks,
                }}
              />
              <TpcInformation
                tpcInfo={{
                  tcpUid: statusInfo.tcpUid,
                  tcpName: statusInfo.tcpName,
                  tcpRoomNumber: statusInfo.tcpRoomNumber,
                }}
              />
            </>
          )}
        </Stack>
      );
    }

    // 4. Deregistration Flow
    if (isDeregistered) {
      return (
        <Stack gap={2}>
          {statusInfo && (
            <>
              <PlacementDeregistrationStatus
                status={{
                  status: statusInfo.status,
                  remarks: statusInfo.remarks,
                }}
              />
              <TpcInformation
                tpcInfo={{
                  tcpUid: statusInfo.tcpUid,
                  tcpName: statusInfo.tcpName,
                  tcpRoomNumber: statusInfo.tcpRoomNumber,
                }}
              />
            </>
          )}
        </Stack>
      );
    }

    return isInstructionRead ? (
      <DropdownContent
        setIsDeregistered={setIsDeregistered}
        setInstructionRead={setInstructionRead}
        setSnackBar={setSnackBar}
        studentName={studentName}
      />
    ) : (
      <PlacementDeregistrationRequest
        setInstructionRead={setInstructionRead}
        setSnackBar={setSnackBar}
        setStudentName={setStudentName}
      />
    );
  };

  return (
    <>
      <Breadcrumb title="Placement Course Deregistration" items={BCrumb} />

      <Stack gap={2}>
        <OpenCloseStatus
          isInterfaceOpen={authData}
          CloseInterface={handleCloseInterface}
        />

        {loading.status ? <LoadingSkeleton /> : renderMainContent()}
      </Stack>

      <Snackbar
        open={snackBar.show}
        autoHideDuration={4000}
        message={snackBar.message}
        onClose={handleCloseSnackbar}
        action={
          <IconButton
            onClick={handleCloseSnackbar}
            size="small"
            aria-label="close"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        }
      />
    </>
  );
}
