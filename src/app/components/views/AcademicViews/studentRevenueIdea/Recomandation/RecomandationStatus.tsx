"use client";
import React, { useEffect, useState } from "react";
import StatusTable from "./StatusTable";
import DialogPop from "../../Templates/DialogPop";
import { IconCircleCheck, IconExclamationCircle } from "@tabler/icons-react";
import {  Stack, Typography } from "@mui/material";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { getSubmittedRevenuIdea, upload_PDF_File } from "@/app/actions/academicActions/studentRevenueIdea";
import { RecomandationStatusInterface } from "@/app/api/interfaces/academicaffair/studentRevenueIdea/interfaces";
import eventBus from "@/utils/globalEvent/eventBus";
import FileUploadTemplate from "../StudentIdea/FileUploadTemplate";
import CustomTableComponent from "../../Templates/CustomTableComponent";
import { Column } from "@/app/api/interfaces/academicaffair/interfaces";


const RecomandationStatus = () => {
  const [dialog, setDialog] = useState<boolean>(false);
  const [submitData, setSubmitData] = useState<RecomandationStatusInterface[]>([]);
  const [currentRow, setCurrentRow] = useState<RecomandationStatusInterface | null>(null);
  const [tableRefreshKey, setTableRefreshKey] = useState(0);
  const { data: session } = useSession();

  const getData = async () => {
    if (!session?.user?.token) return;
    try {
      const response = await getSubmittedRevenuIdea();
      const splitValue = String(session.user.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptedData);
      setSubmitData(Array.isArray(parsedData) ? parsedData : []);
    console.log(submitData);
    
    } catch (error) {
      console.error("Error fetching data:", error);
      setSubmitData([]);
    }
  };

  useEffect(() => {
    if (session) getData();
  }, [session]);

  useEffect(() => {
    const handleFinalData = (data: any[]) => setSubmitData(data);
    eventBus.on("finalDataUpdated", handleFinalData);
    return () => eventBus.off("finalDataUpdated", handleFinalData);
  }, []);

const handleUpload = async (file: File) => {
  if (!currentRow) return;
  try {
    const response = await upload_PDF_File({
      file,
      rowId: String(currentRow.id),
      NameOfFile: file.name.replace(/\.pdf$/i, ""),
    });
    if (response.status === "success") {
      const uploadedFileName = response.ApiData?.FileName || file.name;
       setTableRefreshKey((prev) => prev + 1);
      setSubmitData((prev) =>
        prev.map((item) =>
          item.id === currentRow.id
            ? { ...item, attachment: uploadedFileName }
            : item
        )
      );
     
      setDialog(false);
    } else {
      console.error("❌ Upload failed:", response.message);
    }
  } catch (error) {
    console.error("❌ Error uploading file:", error);
  }
};

const handleDownload = (fileName :string) => {
  const link = document.createElement("a");
  link.href = `http://172.19.2.52/umsweb/webftp/Academic/StudentRevenue/${fileName}`;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const columnstoShow: Column[] = [
  { name: "natureOfIdea", width: "15%" },
  { name: "mode", width: "15%" },
  { name: "hosApproval", width: "10%" },
  { name: "finalSubmitOn", width: "20%" },
  { 
    name: "Upload File", 
    width: "20%",
    contentType: "button",
    ButtonForRow: {
      label: "Upload File",
     variantCondition: (rowData: any) => !!rowData.attachment,
      onClick: (item: any) => {
        setCurrentRow(item);
        if (item.hosApproval === "Approved" && !item.attachment) {
          setDialog(true); 
        } else {
          setDialog(true);
          setTimeout(() => setDialog(false), 1500);
        }
      },
    },
  },
  { 
    name: "Download File", 
    width: "20%",
    contentType: "button",
    ButtonForRow: {
      label: "Download File",
      onClick: (item: any) => handleDownload(item.attachment),
       shouldRender: (item: any) =>
      !!item.attachment &&
      /_\d{8}_\d{6}_/.test(item.attachment)
    },
  },
   {
    name: "View",
    width: "10%",
    contentType: "expand", 
    ButtonForRow: {
      label: "View",
      onClick: function (item: any): void {
        throw new Error("Function not implemented.");
      }
    }
  },
  
];



  return (
    <>
    <br />
      <DialogPop maxWidth="sm" open={dialog}>
        <Stack justifyContent="center" alignItems="center" spacing={2} padding={2}>
          {currentRow?.hosApproval === "Approved" && !currentRow?.attachment ? (
            <>
              <Typography variant="h6" gutterBottom>
                Upload PDF for: {currentRow.natureOfIdea}
              </Typography>
              <FileUploadTemplate
                label="Select PDF File"
                onUpload={handleUpload} 
                onClose={() => {
                  setDialog(false); 
                }}
                autoCloseTime={1500}
              />
            </>
          ) : currentRow?.attachment ? (
            <>
              <IconCircleCheck width={120} height={120} color="green" />
              <Typography variant="h6">File is already uploaded</Typography>
            </>
          ) : (
            <>
              <IconExclamationCircle width={120} height={120} color="red" />
              <Typography variant="h6">Waiting for HOS Approval</Typography>
            </>
          )}
        </Stack>
      </DialogPop>

      {submitData.length === 0 ? (
        <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
          No submissions found.
        </div>
      ) : (
        <CustomTableComponent
           key={`${tableRefreshKey}-${JSON.stringify(submitData)}`}
          tileViewLimit="983px"
          RowExpandComponent={StatusTable}
          columns={columnstoShow}
          data={submitData}
          // expandButton={true}
        />
      )}
    </>
  );
};
export default RecomandationStatus;