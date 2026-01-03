
'use client';
import React, {
    useState,
    useRef,
    useImperativeHandle,
    forwardRef,
} from "react";
import { useSession } from "next-auth/react";
import { Box, Paper, Typography, Chip } from "@mui/material";
import { CloudUpload } from "@mui/icons-material";
import { encryptData, decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { fileUpload } from "@/app/actions/MoocDataAction/MoocDataAction";

export interface FileUploadHandle {
    uploadFile: () => Promise<string | null>;
    hasFile: () => boolean;
    reset: () => void;
}


interface FileUploadProps {
    onFileSelect?: (fileInfo: string | { name?: string; fileName?: string }) => void;
}
// update - 08/12/2025
const FileUpload = forwardRef<FileUploadHandle, FileUploadProps>(
    ({ onFileSelect }, ref) => {
        const { data: session } = useSession();
        const [selectedFile, setSelectedFile] = useState<File | null>(null);
        const fileInputRef = useRef<HTMLInputElement | null>(null);

        const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0] || null;
            setSelectedFile(file);

            if (file) {
                onFileSelect?.({
                    name: file.name,
                    fileName: file.name,
                });
            } else {
                onFileSelect?.("No file selected");
            }
        };

        useImperativeHandle(ref, (): FileUploadHandle => ({
            uploadFile: async () => {
                if (!selectedFile) throw new Error("Please select a file");
                if (!session?.user?.token) {
                    throw new Error("Session or token is missing");
                } else {
                    const splitValue = session.user.token.split("NEXT2121ANG");
                    const key = splitValue[1];

                    const formDataPayload = {
                        routeKey: "files.UploadFile",
                        method: "Post",
                        body: { folderName: "WebFtp/MOOC" },
                        IsFormData: true,
                        IsQueryString: false,
                    };

                    const encrypted = encryptData(JSON.stringify(formDataPayload), key);
                    const result = await fileUpload(encrypted.Data, selectedFile);

                    if (result.status === "success") {
                        const decrypted = decryptDataforResponse(result.apiResponse, key);
                        const parsed = JSON.parse(decrypted);


                        return parsed[0].value as string;
                    } else {
                        throw new Error(result.message);
                    }
                }
            },
            hasFile: () => selectedFile !== null,
            reset: () => {
                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
            },
        }));

        return (
            <Box sx={{ p: 2, width: "100%" }}>
                <Paper
                    variant="outlined"
                    sx={{
                        p: 2,
                        border: "2px dashed grey",
                        textAlign: "center",
                        cursor: "pointer",

                    }}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        id="file-upload-1"
                        ref={fileInputRef}
                        type="file"
                        hidden
                        onChange={handleFileChange}
                    />
                    <CloudUpload fontSize="large" color="action" />
                    <Typography variant="h6" sx={{ mt: 1 }}>
                        Select File
                    </Typography>
                </Paper>

                {selectedFile && (
                    <Box sx={{ mt: 2, display: "flex", alignItems: "center" }}>
                        <Chip label={selectedFile.name} variant="outlined" sx={{ mr: 1 }} />
                        <Typography variant="caption" color="text.secondary">
                            {(selectedFile.size / 1024).toFixed(2)} KB
                        </Typography>
                    </Box>
                )}
            </Box>
        );
    }
);

export default FileUpload;
