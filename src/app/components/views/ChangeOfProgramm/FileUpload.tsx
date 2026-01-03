'use client';
import React, {
    useState,
    useRef,
    useImperativeHandle,
    forwardRef,
} from "react";
import { useSession } from "next-auth/react";
import { Box, Paper, Typography, Chip, Stack } from "@mui/material";
import { CloudUpload } from "@mui/icons-material";
import {
    encryptData,
    decryptDataforResponse,
} from "@/app/api/services/auth/Encrptdecrpt";
import { fileUpload } from "@/app/actions/changeOfProgramAction/ChangeOfProgramAction";

export interface FileUploadHandle {
    uploadFile: () => Promise<string | null>;
    hasFile: () => boolean;
    reset: () => void;
}

interface FileUploadProps {
    onFileSelect?: (fileInfo: string | { name?: string; fileName?: string }) => void;
    label?: string;
}

const FileUpload = forwardRef<FileUploadHandle, FileUploadProps>(
    ({ onFileSelect, label = "Select File" }, ref) => {
        const { data: session } = useSession();
        const [selectedFile, setSelectedFile] = useState<File | null>(null);
        const fileInputRef = useRef<HTMLInputElement | null>(null);

        const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0] || null;
            setSelectedFile(file);

            if (file) {
                onFileSelect?.({ name: file.name, fileName: file.name });
            } else {
                onFileSelect?.("No file selected");
            }
        };

        useImperativeHandle(ref, (): FileUploadHandle => ({
            uploadFile: async () => {
                if (!selectedFile) throw new Error("Please select a file before uploading.");
                if (!session?.user?.token) throw new Error("Session or token missing.");

                const splitValue = session.user.token.split("NEXT2121ANG");
                const key = splitValue[1];

                const formDataPayload = {
                    routeKey: "files.UploadFile",
                    method: "Post",
                    body: { folderName: "COPEligibilityDocs" },
                    IsFormData: true,
                    IsQueryString: false,
                };

                const encrypted = encryptData(JSON.stringify(formDataPayload), key);

                const result = await fileUpload(encrypted.Data, selectedFile);

                if (result.status === "success") {
                    const decrypted = decryptDataforResponse(result.apiResponse, key);
                    const parsed = JSON.parse(decrypted);
                    return parsed?.[0]?.value ?? null;
                } else {
                    throw new Error(result.message || "File upload failed");
                }
            },

            hasFile: () => !!selectedFile,

            reset: () => {
                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
            },
        }));

        return (
            <Box sx={{ width: { xs: "100%", sm: "50%" } }}>
                <Paper
                    variant="outlined"
                    sx={{
                        border: "1px dashed grey",
                        textAlign: "center",
                        cursor: "pointer",
                        py: 2,
                    }}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        hidden
                        onChange={handleFileChange}
                    />
                    <CloudUpload fontSize="small" color="action" />
                    <Typography variant="h6" sx={{ py: 1 }}>
                        {label}
                    </Typography>
                </Paper>

                {selectedFile && (
                    <Stack spacing={1} sx={{ mt: 1, alignItems: "center" }}>
                        <Chip
                            label={`${selectedFile.name} (${(selectedFile.size / 1024).toFixed(2)} KB)`}
                            variant="outlined"
                        />
                    </Stack>
                )}
            </Box>
        );
    }
);

FileUpload.displayName = "FileUpload";
export default FileUpload;
