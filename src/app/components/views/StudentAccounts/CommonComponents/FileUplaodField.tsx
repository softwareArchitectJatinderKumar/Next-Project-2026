// import { useEffect, useState } from "react";
// import { Button, Box, Typography, useTheme } from "@mui/material";
// import { grey } from "@mui/material/colors";

// function FileUploadField({ formik, style }: any) {
//     const [fileName, setFileName] = useState("");

//     const handleFileChange = (event: React.ChangeEvent<HTMLInputElement> | any) => {
//         const file = event.target.files[0];
//         setFileName(file ? file.name : "");
//         formik.setFieldValue("fileUpload", file); // store file in formik
//     };


//     useEffect(() => {

//         if (!formik.values.fileUpload) {
//             setFileName(" ");
//             formik.setFieldValue("fileUpload", null); // remove file from formik
//         }
//     }, [formik.values.fileUpload]);

//     const theme = useTheme();
//     return (
//         <Box
//             style={style}
//             display="flex"
//             flexDirection="row"
//             alignItems="center"
//             gap={1}
//             sx={{
//                 border: `1px solid ${formik.touched.fileUpload && formik.errors.fileUpload ? theme.palette.error.main : grey[300]}`,
//                 borderRadius: 2,
//             }}
//         >
//             {/* Hidden native input */}
//             <input
//                 id="fileUpload"
//                 name="fileUpload"
//                 type="file"
//                 style={{ display: "none" }}
//                 onChange={handleFileChange}
//                 onBlur={formik.handleBlur}
//             />

//             {/* Styled upload button */}
//             <label htmlFor="fileUpload">
//                 <Button
//                     variant="contained"
//                     component="span"
//                     size="small"
//                     sx={{
//                         bgcolor: "primary.main",
//                         color: "white",
//                         borderRadius: 2,
//                         textTransform: "none",
//                         px: 2,
//                         m: .8
//                     }}
//                 >
//                     Upload File
//                 </Button>
//             </label>

//             {/* Show file name */}
//             {fileName && (
//                 <Typography variant="body2" color="text.secondary">
//                     {fileName}
//                 </Typography>
//             )}

//             {/* Error text if needed */}
//             {formik.touched.fileUpload && formik.errors.fileUpload && (
//                 <Typography variant="caption" color="error">
//                     {formik.errors.fileUpload}
//                 </Typography>
//             )}
//         </Box>
//     );
// }

// export default FileUploadField


import { useEffect, useState } from "react";
import { Button, Box, Typography, useTheme } from "@mui/material";
import { grey } from "@mui/material/colors";

function FileUploadField({ formik, style,validationName="fileUpload" }: any) {
    const [fileName, setFileName] = useState("");

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement> | any) => {
        const file = event.target.files[0];
        setFileName(file ? file.name : "");
        formik.setFieldValue(validationName , file); // store file in formik
    };


    useEffect(() => {

        if (!formik.values.fileUpload) {
            setFileName(" ");
            formik.setFieldValue(validationName, null); // remove file from formik
        }
    }, [formik.values.fileUpload]);

    const theme = useTheme();
    return (
        <Box
            style={style}
            display="flex"
            flexDirection="row"
            alignItems="center"
            gap={1}
            sx={{
                border: `1px solid ${formik.touched[validationName] && formik.errors[validationName] ? theme.palette.error.main : grey[300]}`,
                borderRadius: 2,
            }}
        >
            {/* Hidden native input */}
            <input
                id={validationName}
                name={validationName}
                type="file"
                style={{ display: "none" }}
                onChange={handleFileChange}
                onBlur={formik.handleBlur}
            />

            {/* Styled upload button */}
            <label htmlFor={validationName}>
                <Button
                    variant="contained"
                    component="span"
                    size="small"
                    sx={{
                        bgcolor: "primary.main",
                        color: "white",
                        borderRadius: 2,
                        textTransform: "none",
                        px: 2,
                        m: .8
                    }}
                >
                    Upload File
                </Button>
            </label>

            {/* Show file name */}
            {fileName && (
                <Typography variant="body2" color="text.secondary">
                    {fileName}
                </Typography>
            )}

            {/* Error text if needed */}
            {formik.touched[validationName] && formik.errors[validationName] && (
                <Typography variant="caption" color="error">
                    {formik.errors[validationName]}
                </Typography>
            )}
        </Box>
    );
}

export default FileUploadField
