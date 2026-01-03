"use client";
import React, { useState } from "react";
import { Box, Button, LinearProgress, Typography, Stack, IconButton } from "@mui/material";
import { IconUpload, IconFile, IconX, IconCircleCheck } from "@tabler/icons-react";

interface FileUploadProps {
  label?: string;
  onFileSelect?: (file: File | null) => void;
  onUpload?: (file: File) => Promise<void>;
  onClose?: () => void;
  autoCloseTime?: number;
}

const FileUploadTemplate: React.FC<FileUploadProps> = ({
  label = "Select File",
  onFileSelect,
  onUpload,
  onClose,
  autoCloseTime = 10000,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    setUploaded(false);
    setProgress(0);
    if (onFileSelect) onFileSelect(file);
  };

  const handleUpload = async () => {
    if (!selectedFile || !onUpload) return;

    setUploading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100; 
        return prev + 2;
      });
    }, );

    try {
      await onUpload(selectedFile);
      clearInterval(interval);
      setProgress(100);
      setUploading(false);
      setUploaded(true); 
      if (onClose) {
        setTimeout(() => {
          onClose();
        }, autoCloseTime);
      }
    } catch (error) {
      clearInterval(interval);
      setUploading(false);
      setProgress(0);
      console.error("Upload failed:", error);
    }
  };

  return (
    <Box
      sx={{
        p: { xs: 3, sm: 4 },
        width: { xs: "90%", sm: 400, md: 500 },
        minHeight: { xs: 200, sm: 200 },
        border: 2,
        borderColor: "grey.400",
        borderStyle: "dashed",
        borderRadius: 3,
        textAlign: "center",
        position: "relative",
        "&:hover": { borderColor: "primary.main" },
        mx: "auto",
      }}
    >
      {onClose && (
        <IconButton onClick={onClose} size="medium" sx={{ position: "absolute", top: 12, right: 12 }}>
          <IconX size={20} />
        </IconButton>
      )}

      <Stack spacing={{ xs: 2, sm: 3 }} alignItems="center" justifyContent="center" height="100%">
        <Button
          variant="contained"
          component="label"
          startIcon={<IconUpload size={20} />}
          disabled={uploading || uploaded}
          sx={{ width: { xs: "100%", sm: "auto" }, fontSize: { xs: "0.9rem", sm: "1rem" } }}
        >
          {label}
          <input type="file" accept=".pdf" hidden onChange={handleFileChange} />
        </Button>

        {selectedFile && (
          <Stack alignItems="center" spacing={1} width="100%">
            <Typography
              variant="subtitle1"
              color="textPrimary"
              sx={{ wordBreak: "break-word", fontSize: { xs: "0.9rem", sm: "1rem" } }}
            >
              <IconFile size={18} style={{ marginRight: 6, verticalAlign: "middle" }} />
              {selectedFile.name}
            </Typography>

            {uploading && (
              <Box width="100%">
                <LinearProgress variant="determinate" value={progress} />
                <Typography variant="caption" color="textSecondary">
                  Uploading... {progress}%
                </Typography>
              </Box>
            )}

            {!uploading && !uploaded && onUpload && (
              <Button variant="outlined" size="large" onClick={handleUpload} sx={{ mt: 1 }}>
                Upload
              </Button>
            )}

            {uploaded && (
              <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                <IconCircleCheck color="green" />
                <Typography color="green" variant="subtitle2">
                  File "{selectedFile.name}" uploaded successfully!
                </Typography>
              </Stack>
            )}
          </Stack>
        )}
      </Stack>
    </Box>
  );
};

export default FileUploadTemplate;

