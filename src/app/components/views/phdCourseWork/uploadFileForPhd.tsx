import React, { useState } from 'react';
import { Box, Typography, Paper, Button, Slide, IconButton, Snackbar } from '@mui/material';
import { TransitionProps } from "@mui/material/transitions";
import { styled } from '@mui/material/styles';
import CloseIcon from "@mui/icons-material/Close";
import { submitDoc } from '@/app/actions/phdCourseWork/GetStudentDetails';

const UploadBox = styled(Paper, { shouldForwardProp: (prop) => prop !== 'dragActive' })<{ dragActive?: boolean }>(({ theme, dragActive }) => ({
  border: `2px dashed ${dragActive ? theme.palette.primary.main : theme.palette.grey[400]}`,
  backgroundColor: dragActive ? theme.palette.action.hover : theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(2),
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.light,
  },
}));

export default function UploadFileForPhd() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    vertical: "top" | "bottom";
    horizontal: "left" | "center" | "right";
    message: string;
    Transition: React.ComponentType<
      TransitionProps & {
        children: React.ReactElement<any, any>;
      }
    >;
  }>({
    open: false,
    vertical: "bottom",
    horizontal: "center",
    message: "",
    Transition: Slide,
  });
  const { vertical, horizontal } = snackbar;

  const handleImage = async (currentFile: File | null) => {
    if (!currentFile) return;

    const name = currentFile.name.toLowerCase();

    // Validate file type
    if (!name.endsWith('.jpg') && !name.endsWith('.jpeg') && !name.endsWith('.png') && !name.endsWith('.pdf')) {
      setSnackbar({
        ...snackbar,
        open: true,
        message: "File must be an image (jpg/png) or PDF",
      });
      setFile(null);
      return;
    }

    // Image size limit: 100 KB
    if ((name.endsWith('.jpg') || name.endsWith('.jpeg') || name.endsWith('.png')) && currentFile.size > 100 * 1024) {
      setSnackbar({
        ...snackbar,
        open: true,
        message: "File size must be less than 100 kb",
      });
      setFile(null);
      return;
    }

    // PDF size limit: 500 KB
    if (name.endsWith('.pdf') && currentFile.size > 500 * 1024) {
      setSnackbar({
        ...snackbar,
        open: true,
        message: "PDF size must be less than 500 kb",
      });
      setFile(null);
      return;
    }

    try {
      const res = await submitDoc(currentFile) as any;

      if (res && res.success) {
        setFile(currentFile);
        setSnackbar({
          ...snackbar,
          open: true,
          message: "File uploaded successfully!",
        });
      } else if (res && res.error) {
        setSnackbar({
          ...snackbar,
          open: true,
          message: `Upload failed: ${res.error}`,
        });
        setFile(null);
      } else {
        // submitDoc returned void or an unexpected response
        setSnackbar({
          ...snackbar,
          open: true,
          message: "Upload finished but no response from server",
        });
        setFile(null);
      }
    } catch (err: any) {
      setSnackbar({
        ...snackbar,
        open: true,
        message: "Unexpected error occurred while uploading",
      });
      const input = document.getElementById('fileInput') as HTMLInputElement | null;
      if (input) input.value = '';
      setFile(null);
    }
  }

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      // Only accept the first file even if multiple files are dropped
      handleImage(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      // Only accept the first file
      handleImage(e.target.files[0]);
    }
  };

  const handleClick = () => {
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
      fileInput.click();
    }
  };

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', mb: 4 }}>
      <UploadBox
        elevation={0}
        dragActive={dragActive}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          id="fileInput"
          type="file"
          accept="image/*,.pdf"
          style={{ display: 'none' }}
          onChange={handleChange}
        />

        <Box>
          <Button
            variant="text"
            sx={{
              textTransform: 'none',
              color: 'text.primary',
              fontWeight: 500,
              '&:hover': {
                backgroundColor: 'transparent',
                color: 'text.secondary',
              }
            }}
          >
            Click to browse
          </Button>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1 }}>
            or
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1 }}>
            Drop your file here
          </Typography>
        </Box>

        {file && (
          <Typography
            variant="body2"
            sx={{ mt: 3, color: 'text.primary' }}
          >
            Selected: {file?.name}
          </Typography>
        )}
      </UploadBox>
      <Snackbar
        key={snackbar.horizontal + snackbar.vertical}
        open={snackbar.open}
        autoHideDuration={2000}
        sx={{
          "& .MuiSnackbarContent-root": {
            borderRadius: "6px",
          },
        }}
        anchorOrigin={{ vertical, horizontal }}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        TransitionComponent={snackbar.Transition}
        message={
          snackbar.open ? (
            <Typography variant="body1" fontWeight="semibold">
              {snackbar.message}
            </Typography>
          ) : undefined
        }
        action={
          <React.Fragment>
            <IconButton
              aria-label="close"
              color="inherit"
              sx={{ p: 0.5 }}
              size="small"
              onClick={() =>
                setSnackbar({ ...snackbar, open: false })
              }
            >
              <CloseIcon />
            </IconButton>
          </React.Fragment>
        }
      />
    </Box>
  );
}