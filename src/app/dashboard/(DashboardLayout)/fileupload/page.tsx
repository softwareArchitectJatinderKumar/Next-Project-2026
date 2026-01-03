// // "use client"
// // import { useFormik } from 'formik';
// // import * as Yup from 'yup';
// // import { uploadFormData } from '@/app/actions/fileuplaodAction/fileuplaodAction';
// // import { useState } from 'react';


// // import Typography from "@mui/material/Typography";
// // import Box from '@mui/material/Box';
// // import { Card } from '@mui/material';


// // export default function Home() {
// //   const [apiResponse, setApiResponse] = useState<{
// //     status: 'success' | 'error';
// //     message: string;
// //     data?: any;
// //   } | null>(null);

// //   const validationSchema = Yup.object({
// //     name: Yup.string().required('Name is required'),
// //     age: Yup.number()
// //       .required('Age is required')
// //       .positive('Age must be positive')
// //       .integer('Age must be an integer'),
// //     file: Yup.mixed()
// //       .required('File is required')
// //       .test('fileType', 'Unsupported file format', (value) => {
// //         if (!value) return false;
// //         const file = value as File;
// //         return ['image/jpeg', 'image/png', 'application/pdf'].includes(file.type);
// //       })
// //   });

// //   const formik = useFormik({
// //     initialValues: {
// //       name: '',
// //       age: '',
// //       file: null as File | null
// //     },
// //     validationSchema,
// //     onSubmit: async (values, { setSubmitting }) => {
// //       setApiResponse(null); // Clear previous response
// //       try {
// //         if (!values.file) {
// //           throw new Error('No file selected');
// //         }
        
// //         const result = await uploadFormData(values.name, values.age, values.file);
// //         setApiResponse({
// //           status: 'success',
// //           message: result.message,
// //           data: result.apiResponse
// //         });
// //       } catch (error: any) {
// //         setApiResponse({
// //           status: 'error',
// //           message: error.message,
// //           data: error.response?.data
// //         });
// //       } finally {
// //         setSubmitting(false);
// //       }
// //     }
// //   });

// //   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
// //     const file = event.currentTarget.files ? event.currentTarget.files[0] : null;
// //     formik.setFieldValue('file', file);
// //   };

// //   return (
// // <Card>
// //     <Box style={{
// //       display: 'flex',
// //       flexDirection: 'column',
// //       alignItems: 'center',
// //       justifyContent: 'center',
   
// //       textAlign: 'center',
// //       padding: '20px'
// //     }}>
// //       <Typography style={{ marginBottom: '2rem' }}>Submit your details</Typography>
      
      

// //       <form onSubmit={formik.handleSubmit} encType="multipart/form-data" style={{
// //         display: 'flex',
// //         flexDirection: 'column',
// //         gap: '1rem',
// //         width: '100%',
// //         maxWidth: '400px'
// //       }}>
// //         {/* Name Field */}
// //         <Box style={{ width: '100%' }}>
// //           <label htmlFor="name">Name:</label>
// //           <input
// //             id="name"
// //             name="name"
// //             type="text"
// //             onChange={formik.handleChange}
// //             onBlur={formik.handleBlur}
// //             value={formik.values.name}
// //             style={{ width: '100%', padding: '0.5rem' }}
// //           />
// //           {formik.touched.name && formik.errors.name ? (
// //             <Box style={{ color: 'red' }}>{formik.errors.name}</Box>
// //           ) : null}
// //         </Box>
        
// //         {/* Age Field */}
// //         <Box style={{ width: '100%' }}>
// //           <label htmlFor="age">Age:</label>
// //           <input
// //             id="age"
// //             name="age"
// //             type="number"
// //             onChange={formik.handleChange}
// //             onBlur={formik.handleBlur}
// //             value={formik.values.age}
// //             style={{ width: '100%', padding: '0.5rem' }}
// //           />
// //           {formik.touched.age && formik.errors.age ? (
// //             <Box style={{ color: 'red' }}>{formik.errors.age}</Box>
// //           ) : null}
// //         </Box>
        
// //         {/* File Field */}
// //         <Box style={{ width: '100%' }}>
// //           <label htmlFor="file">Upload File:</label>
// //           <input
// //             id="file"
// //             name="file"
// //             type="file"
// //             onChange={handleFileChange}
// //             onBlur={formik.handleBlur}
// //             style={{ width: '100%' }}
// //           />
// //           {formik.touched.file && formik.errors.file ? (
// //             <Box style={{ color: 'red' }}>{formik.errors.file}</Box>
// //           ) : null}
// //         </Box>
        
// //         <button 
// //           type="submit" 
// //           disabled={formik.isSubmitting}
// //           style={{
// //             padding: '0.75rem',
// //             backgroundColor: formik.isSubmitting ? '#ccc' : '#0070f3',
// //             color: 'white',
// //             border: 'none',
// //             borderRadius: '4px',
// //             cursor: 'pointer',
// //             marginTop: '1rem'
// //           }}
// //         >
// //           {formik.isSubmitting ? 'Submitting...' : 'Submit'}
// //         </button>
// //       </form>
// //       {/* API Response Display */}
// //       {apiResponse && (
// //         <Box style={{
// //           marginTop: '2rem',
// //           padding: '1rem',
// //           backgroundColor: apiResponse.status === 'success' ? '#f0fff4' : '#fff5f5',
// //           border: `1px solid ${apiResponse.status === 'success' ? '#38a169' : '#e53e3e'}`,
// //           borderRadius: '8px',
// //           width: '100%',
// //           maxWidth: '400px',
// //           textAlign: 'left'
// //         }}>
// //           <h3 style={{ 
// //             color: apiResponse.status === 'success' ? '#38a169' : '#e53e3e',
// //             marginTop: 0
// //           }}>
// //             {apiResponse.status === 'success' ? 'Success' : 'Error'}
// //           </h3>
// //           <p>{apiResponse.message}</p>
          
// //           {/* Show detailed API response if available */}
// //           {apiResponse.data && (
// //             <details style={{ marginTop: '1rem' }}>
// //               <summary>API Response Details</summary>
// //               <pre style={{
// //                 backgroundColor: '#f8f8f8',
// //                 padding: '0.5rem',
// //                 borderRadius: '4px',
// //                 overflowX: 'auto'
// //               }}>
// //                 {JSON.stringify(apiResponse.data, null, 2)}
// //               </pre>
// //             </details>
// //           )}
// //         </Box>
// //       )}
// //     </Box>
// //     </Card>
   
// //   );
// // }

// // "use client";
// // import { useFormik } from 'formik';
// // import * as Yup from 'yup';
// // import { uploadFormData } from '@/app/actions/fileuplaodAction/fileuplaodAction';
// // import { useState } from 'react';

// // import Typography from "@mui/material/Typography";
// // import Box from '@mui/material/Box';
// // import { Card } from '@mui/material';
// // import { useSession } from 'next-auth/react';
// // import { encryptData } from '@/app/api/services/auth/Encrptdecrpt';

// // export default function Home() {
// //   const { data: session } = useSession();
// //   const [apiResponse, setApiResponse] = useState<{
// //     status: 'success' | 'error';
// //     message: string;
// //     data?: any;
// //   } | null>(null);

// //   const validationSchema = Yup.object({
// //     name: Yup.string().required('Name is required'),
// //     age: Yup.number()
// //       .required('Age is required')
// //       .positive('Age must be positive')
// //       .integer('Age must be an integer'),
// //     file: Yup.mixed()
// //       .required('File is required')
// //       .test('fileType', 'Unsupported file format', (value) => {
// //         if (!(value instanceof File)) return false;
// //         return ['image/jpeg', 'image/png', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'].includes(value.type);
// //       }),
// //     file2: Yup.mixed()
// //       .required('Second file is required')
// //       .test('fileType', 'Unsupported file format', (value) => {
// //         if (!(value instanceof File)) return false;
// //         return ['image/jpeg', 'image/png', 'application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'].includes(value.type);
// //       }),
// //   });

// //   const formik = useFormik({
// //     initialValues: {
// //       name: '',
// //       age: '',
// //       file: null as File | null,
// //       file2: null as File | null,
// //     },
// //     validationSchema,
// //     onSubmit: async (values, { setSubmitting }) => {
// //       setApiResponse(null);
// //       try {
// //         if (!values.file || !values.file2) {
// //           throw new Error('Both files must be selected');
// //         }
// //           if (!session || !session.user || !session.user.token) {
// //                 throw new Error("Session or token is missing");
// //               }
// //             const  formfields={
// //               Name:values.name, Age:values.age.toString()
// //               }
// //               // console.log("parameter",formfields)
        
// //               let splitValue = session.user.token.split("NEXT2121ANG");
// //               const credentialsJson = JSON.stringify(formfields);
        
// //               // Encrypt the data
// //               const { Data } = encryptData(credentialsJson, splitValue[1]);

// //         const result = await uploadFormData(Data, values.file, values.file2);
// //         setApiResponse({
// //           status: 'success',
// //           message: result.message,
// //           data: result.apiResponse
// //         });
// //       } catch (error: any) {
// //         setApiResponse({
// //           status: 'error',
// //           message: error.message,
// //           data: error.response?.data
// //         });
// //       } finally {
// //         setSubmitting(false);
// //       }
// //     },
// //   });

// //   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
// //     const { name, files } = event.target;
// //     const file = files ? files[0] : null;
// //     formik.setFieldValue(name, file);
// //   };

// //   return (
// //     <Card>
// //       <Box
// //         sx={{
// //           display: 'flex',
// //           flexDirection: 'column',
// //           alignItems: 'center',
// //           padding: '20px',
// //         }}
// //       >
// //         <Typography sx={{ mb: 4 }}>Submit your details</Typography>

// //         <form
// //           onSubmit={formik.handleSubmit}
// //           encType="multipart/form-data"
// //           style={{
// //             display: 'flex',
// //             flexDirection: 'column',
// //             gap: '1rem',
// //             width: '100%',
// //             maxWidth: '400px',
// //           }}
// //         >
// //           <Box>
// //             <label htmlFor="name">Name:</label>
// //             <input
// //               id="name"
// //               name="name"
// //               type="text"
// //               onChange={formik.handleChange}
// //               onBlur={formik.handleBlur}
// //               value={formik.values.name}
// //               style={{ width: '100%', padding: '0.5rem' ,borderRadius:'5px'}}
// //             />
// //             {formik.touched.name && formik.errors.name && (
// //               <Box sx={{ color: 'red' }}>{formik.errors.name}</Box>
// //             )}
// //           </Box>

// //           <Box>
// //             <label htmlFor="age">Age:</label>
// //             <input
// //               id="age"
// //               name="age"
// //               type="number"
// //               onChange={formik.handleChange}
// //               onBlur={formik.handleBlur}
// //               value={formik.values.age}
// //               style={{ width: '100%', padding: '0.5rem',borderRadius:'10px' }}
// //             />
// //             {formik.touched.age && formik.errors.age && (
// //               <Box sx={{ color: 'red' }}>{formik.errors.age}</Box>
// //             )}
// //           </Box>

// //           <Box>
// //             <label htmlFor="file">Project:</label>
// //             <input
// //               id="file"
// //               name="file"
// //               type="file"
// //               onChange={handleFileChange}
// //               onBlur={formik.handleBlur}
// //               style={{ width: '100%',borderRadius:'10px' }}
// //             />
// //             {formik.touched.file && formik.errors.file && (
// //               <Box sx={{ color: 'red' }}>{formik.errors.file}</Box>
// //             )}
// //           </Box>

// //           <Box>
// //             <label htmlFor="file2">Assignment:</label>
// //             <input
// //               id="file2"
// //               name="file2"
// //               type="file"
// //               onChange={handleFileChange}
// //               onBlur={formik.handleBlur}
// //               style={{ width: '100%',borderRadius:'10px' }}
              
// //             />
// //             {formik.touched.file2 && formik.errors.file2 && (
// //               <Box sx={{ color: 'red' }}>{formik.errors.file2}</Box>
// //             )}
// //           </Box>

// //           <button
// //             type="submit"
// //             disabled={formik.isSubmitting}
// //             style={{
// //               padding: '0.75rem',
// //               backgroundColor: formik.isSubmitting ? '#ccc' : '#0070f3',
// //               color: 'white',
// //               border: 'none',
// //               borderRadius: '5px',
// //               cursor: 'pointer',
// //             }}
// //           >
// //             {formik.isSubmitting ? 'Submitting...' : 'Submit'}
// //           </button>
// //         </form>

// //         {apiResponse && (
// //           <Box
// //             sx={{
// //               mt: 4,
// //               p: 2,
// //               backgroundColor: apiResponse.status === 'success' ? '#f0fff4' : '#fff5f5',
// //               border: `1px solid ${apiResponse.status === 'success' ? '#38a169' : '#e53e3e'}`,
// //               borderRadius: '8px',
// //               width: '100%',
// //               maxWidth: '400px',
// //               textAlign: 'left',
// //             }}
// //           >
// //             <h3 style={{ color: apiResponse.status === 'success' ? '#38a169' : '#e53e3e' }}>
// //               {apiResponse.status === 'success' ? 'Success' : 'Error'}
// //             </h3>
// //             <p>{apiResponse.message}</p>
// //             {apiResponse.data && (
// //               <details style={{ marginTop: '1rem' }}>
// //                 <summary>API Response Details</summary>
// //                 <pre style={{
// //                   backgroundColor: '#f8f8f8',
// //                   padding: '0.5rem',
// //                   borderRadius: '4px',
// //                   overflowX: 'auto'
// //                 }}>
// //                   {JSON.stringify(apiResponse.data, null, 2)}
// //                 </pre>
// //               </details>
// //             )}
// //           </Box>
// //         )}
// //       </Box>
// //     </Card>
// //   );
// // }



// "use client";
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
// import { uploadFormData } from '@/app/actions/fileuplaodAction/fileuplaodAction';
// import { useState } from 'react';

// import Typography from "@mui/material/Typography";
// import Box from '@mui/material/Box';
// import { Card, Button, IconButton } from '@mui/material';
// import { useSession } from 'next-auth/react';
// import { encryptData } from '@/app/api/services/auth/Encrptdecrpt';
// import DeleteIcon from '@mui/icons-material/Delete';

// export default function Home() {
//   const { data: session } = useSession();
//   const [apiResponse, setApiResponse] = useState<{
//     status: 'success' | 'error';
//     message: string;
//     data?: any;
//   } | null>(null);

//   const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: File | null }>({
//     file: null,
//     file2: null,
//   });

//   const validationSchema = Yup.object({
//     name: Yup.string().required('Name is required'),
//     age: Yup.number()
//       .required('Age is required')
//       .positive('Age must be positive')
//       .integer('Age must be an integer'),
//     file: Yup.mixed()
//       .required('File is required')
//       .test('fileType', 'Unsupported file format', (value) => {
//         if (!(value instanceof File)) return false;
//         return ['image/jpeg', 'image/png', 'application/pdf','image/webp', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'].includes(value.type);
//       }),
//     file2: Yup.mixed()
//       .required('Second file is required')
//       .test('fileType', 'Unsupported file format', (value) => {
//         if (!(value instanceof File)) return false;
//         return ['image/jpeg', 'image/png', 'application/pdf','image/webp','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'].includes(value.type);
//       }),
//   });

//   const formik = useFormik({
//     initialValues: {
//       name: '',
//       age: '',
//       file: null as File | null,
//       file2: null as File | null,
//     },
//     validationSchema,
//     onSubmit: async (values, { setSubmitting }) => {
//       setApiResponse(null);
//       try {
//         if (!values.file || !values.file2) {
//           throw new Error('Both files must be selected');
//         }
//         if (!session || !session.user || !session.user.token) {
//           throw new Error("Session or token is missing");
//         }
        
//         const formfields = {
//           Name: values.name,
//           Age: values.age.toString(),
//         };

//         let splitValue = session.user.token.split("NEXT2121ANG");
//         const credentialsJson = JSON.stringify(formfields);

//         // Encrypt the data
//         const { Data } = encryptData(credentialsJson, splitValue[1]);

//         const result = await uploadFormData(Data, values.file, values.file2);
//         setApiResponse({
//           status: 'success',
//           message: result.message,
//           data: result.apiResponse,
//         });
//       } catch (error: any) {
//         setApiResponse({
//           status: 'error',
//           message: error.message,
//           data: error.response?.data,
//         });
//       } finally {
//         setSubmitting(false);
//       }
//     },
//   });

//   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, key: string) => {
//     const { files } = event.target;
//     const file = files ? files[0] : null;
//     formik.setFieldValue(key, file);
//     setUploadedFiles((prev) => ({ ...prev, [key]: file }));
//   };

//   const handleDelete = (key: string) => {
//     formik.setFieldValue(key, null);
//     setUploadedFiles((prev) => ({ ...prev, [key]: null }));
//   };

//   return (
//     <Card>
//       <Box
//         sx={{
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           padding: '20px',
//         }}
//       >
//         <Typography sx={{ mb: 4 }}>Submit your details</Typography>

//         <form
//           onSubmit={formik.handleSubmit}
//           encType="multipart/form-data"
//           style={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '1rem',
//             width: '100%',
//             maxWidth: '400px',
//           }}
//         >
//           <Box>
//             <label htmlFor="name">Name:</label>
//             <input
//               id="name"
//               name="name"
//               type="text"
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               value={formik.values.name}
//               style={{ width: '100%', padding: '0.5rem' ,borderRadius:'5px'}}
//             />
//             {formik.touched.name && formik.errors.name && (
//               <Box sx={{ color: 'red' }}>{formik.errors.name}</Box>
//             )}
//           </Box>

//           <Box>
//             <label htmlFor="age">Age:</label>
//             <input
//               id="age"
//               name="age"
//               type="number"
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               value={formik.values.age}
//               style={{ width: '100%', padding: '0.5rem',borderRadius:'10px' }}
//             />
//             {formik.touched.age && formik.errors.age && (
//               <Box sx={{ color: 'red' }}>{formik.errors.age}</Box>
//             )}
//           </Box>

//           {/* File Upload Section */}
//           <Box>
//             <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
//               Upload Project
//               <input
//                 type="file"
//                 hidden
//                 onChange={(e) => handleFileChange(e, 'file')}
//               />
//             </Button>
//             {uploadedFiles.file && (
//               <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                 <Typography>{uploadedFiles.file.name}</Typography>
//                 <IconButton onClick={() => handleDelete('file')} color="error">
//                   <DeleteIcon />
//                 </IconButton>
//               </Box>
//             )}
//             {formik.touched.file && formik.errors.file && (
//               <Box sx={{ color: 'red' }}>{formik.errors.file}</Box>
//             )}
//           </Box>

//           <Box>
//             <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
//               Upload Assignment
//               <input
//                 type="file"
//                 hidden
//                 onChange={(e) => handleFileChange(e, 'file2')}
//               />
//             </Button>
//             {uploadedFiles.file2 && (
//               <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                 <Typography>{uploadedFiles.file2.name}</Typography>
//                 <IconButton onClick={() => handleDelete('file2')} color="error">
//                   <DeleteIcon />
//                 </IconButton>
//               </Box>
//             )}
//             {formik.touched.file2 && formik.errors.file2 && (
//               <Box sx={{ color: 'red' }}>{formik.errors.file2}</Box>
//             )}
//           </Box>

//           <button
//             type="submit"
//             disabled={formik.isSubmitting}
//             style={{
//               padding: '0.75rem',
//               backgroundColor: formik.isSubmitting ? '#ccc' : '#0070f3',
//               color: 'white',
//               border: 'none',
//               borderRadius: '5px',
//               cursor: 'pointer',
//             }}
//           >
//             {formik.isSubmitting ? 'Submitting...' : 'Submit'}
//           </button>
//         </form>

//         {apiResponse && (
//           <Box
//             sx={{
//               mt: 4,
//               p: 2,
//               backgroundColor: apiResponse.status === 'success' ? '#f0fff4' : '#fff5f5',
//               border: `1px solid ${apiResponse.status === 'success' ? '#38a169' : '#e53e3e'}`,
//               borderRadius: '8px',
//               width: '100%',
//               maxWidth: '400px',
//               textAlign: 'left',
//             }}
//           >
//             <h3 style={{ color: apiResponse.status === 'success' ? '#38a169' : '#e53e3e' }}>
//               {apiResponse.status === 'success' ? 'Success' : 'Error'}
//             </h3>
//             <p>{apiResponse.message}</p>
//             {apiResponse.data && (
//               <details style={{ marginTop: '1rem' }}>
//                 <summary>API Response Details</summary>
//                 <pre style={{
//                   backgroundColor: '#f8f8f8',
//                   padding: '0.5rem',
//                   borderRadius: '4px',
//                   overflowX: 'auto'
//                 }}>
//                   {JSON.stringify(apiResponse.data, null, 2)}
//                 </pre>
//               </details>
//             )}
//           </Box>
//         )}
//       </Box>
//     </Card>
//   );
// }




"use client";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { uploadFormData } from '@/app/actions/fileuplaodAction/fileuplaodAction';
import { useState } from 'react';

import {
  Typography,
  Box,
  Card,
  Button,
  IconButton,
  TextField,
  Grid,
  Paper,
  Avatar,
  InputAdornment,
  Alert,
  AlertTitle,
  CircularProgress,
  Chip
} from '@mui/material';
import { useSession } from 'next-auth/react';
import { encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { Delete, CloudUpload, Description, Person, Numbers } from '@mui/icons-material';

export default function Home() {
  const { data: session } = useSession();
  const [apiResponse, setApiResponse] = useState<{
    status: 'success' | 'error';
    message: string;
    data?: any;
  } | null>(null);

  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: File | null }>({
    file: null,
    file2: null,
  });

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    age: Yup.number()
      .required('Age is required')
      .positive('Age must be positive')
      .integer('Age must be an integer'),
    file: Yup.mixed()
      .required('File is required')
      .test('fileType', 'Unsupported file format', (value) => {
        if (!(value instanceof File)) return false;
        return ['image/jpeg', 'image/png', 'application/pdf','image/webp', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'].includes(value.type);
      }),
    file2: Yup.mixed()
      .required('Second file is required')
      .test('fileType', 'Unsupported file format', (value) => {
        if (!(value instanceof File)) return false;
        return ['image/jpeg', 'image/png', 'application/pdf','image/webp','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'].includes(value.type);
      }),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      age: '',
      file: null as File | null,
      file2: null as File | null,
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setApiResponse(null);
      try {
        if (!values.file || !values.file2) {
          throw new Error('Both files must be selected');
        }
        if (!session || !session.user || !session.user.token) {
          throw new Error("Session or token is missing");
        }
        
        const formfields = {
          Name: values.name,
          Age: values.age.toString(),
        };

        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);

        // Encrypt the data
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const result = await uploadFormData(Data, values.file, values.file2);
        setApiResponse({
          status: 'success',
          message: result.message,
          data: result.apiResponse,
        });
      } catch (error: any) {
        setApiResponse({
          status: 'error',
          message: error.message,
          data: error.response?.data,
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, key: string) => {
    const { files } = event.target;
    const file = files ? files[0] : null;
    formik.setFieldValue(key, file);
    setUploadedFiles((prev) => ({ ...prev, [key]: file }));
  };

  const handleDelete = (key: string) => {
    formik.setFieldValue(key, null);
    setUploadedFiles((prev) => ({ ...prev, [key]: null }));
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
       
        p: 2,
         background: 'primary.main'
      }}
    >
      <Card
        elevation={6}
        sx={{
          width: '100%',
          maxWidth: '700px',
          p: 4,
          borderRadius: 3,
          background: 'primary.main'
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Avatar sx={{ 
            bgcolor: 'primary.main', 
            width: 60, 
            height: 60,
            mx: 'auto',
            mb: 2
          }}>
            <Description fontSize="large" />
          </Avatar>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
            Document Submission
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Please fill in your details and upload required files
          </Typography>
        </Box>

        <form onSubmit={formik.handleSubmit} encType="multipart/form-data">
          <Grid container spacing={3}>
            <Grid size={{xs:12,sm:6}}>
              <TextField
                fullWidth
                id="name"
                name="name"
                label="Full Name"
                variant="outlined"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid size={{xs:12,sm:6}}>
              <TextField
                fullWidth
                id="age"
                name="age"
                label="Age"
                type="number"
                variant="outlined"
                value={formik.values.age}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.age && Boolean(formik.errors.age)}
                helperText={formik.touched.age && formik.errors.age}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Numbers color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* File Upload Sections */}
            <Grid size={{xs:12,sm:6}}>
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  border: '2px dashed',
                  borderColor: formik.touched.file && formik.errors.file ? 'error.main' : 'grey.300',
                  backgroundColor: 'grey.50',
                  textAlign: 'center',
                  cursor: 'pointer',
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'action.hover'
                  }
                }}
                onClick={() => document.getElementById('file-upload-1')?.click()}
              >
                <input
                  id="file-upload-1"
                  type="file"
                  hidden
                  onChange={(e) => handleFileChange(e, 'file')}
                />
                <CloudUpload fontSize="large" color="action" />
                <Typography variant="h6" sx={{ mt: 1 }}>
                  Upload Project
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  (JPEG, PNG, PDF, DOCX, XLSX)
                </Typography>
              </Paper>
              
              {uploadedFiles.file && (
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center' }}>
                  <Chip
                    label={uploadedFiles.file.name}
                    onDelete={() => handleDelete('file')}
                    deleteIcon={<Delete />}
                    variant="outlined"
                    sx={{ mr: 1 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    {(uploadedFiles.file.size / 1024).toFixed(2)} KB
                  </Typography>
                </Box>
              )}
              {formik.touched.file && formik.errors.file && (
                <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
                  {formik.errors.file}
                </Typography>
              )}
            </Grid>

            <Grid size={{xs:12,md:6}}>
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  border: '2px dashed',
                  borderColor: formik.touched.file2 && formik.errors.file2 ? 'error.main' : 'grey.300',
                  backgroundColor: 'grey.50',
                  textAlign: 'center',
                  cursor: 'pointer',
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'action.hover'
                  }
                }}
                onClick={() => document.getElementById('file-upload-2')?.click()}
              >
                <input
                  id="file-upload-2"
                  type="file"
                  hidden
                  onChange={(e) => handleFileChange(e, 'file2')}
                />
                <CloudUpload fontSize="large" color="action" />
                <Typography variant="h6" sx={{ mt: 1 }}>
                  Upload Assignment
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  (JPEG, PNG, PDF, DOCX, XLSX)
                </Typography>
              </Paper>
              
              {uploadedFiles.file2 && (
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center' }}>
                  <Chip
                    label={uploadedFiles.file2.name}
                    onDelete={() => handleDelete('file2')}
                    deleteIcon={<Delete />}
                    variant="outlined"
                    sx={{ mr: 1 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    {(uploadedFiles.file2.size / 1024).toFixed(2)} KB
                  </Typography>
                </Box>
              )}
              {formik.touched.file2 && formik.errors.file2 && (
                <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
                  {formik.errors.file2}
                </Typography>
              )}
            </Grid>

            <Grid size={{xs:12}}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                type="submit"
                disabled={formik.isSubmitting}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 'bold',
                  fontSize: '1rem'
                }}
              >
                {formik.isSubmitting ? (
                  <>
                    <CircularProgress size={24} color="inherit" sx={{ mr: 1 }} />
                    Submitting...
                  </>
                ) : (
                  'Submit Documents'
                )}
              </Button>
            </Grid>
          </Grid>
        </form>

        {apiResponse && (
          <Box sx={{ mt: 4 }}>
            <Alert
              severity={apiResponse.status}
              sx={{
                borderRadius: 2,
                alignItems: 'center'
              }}
            >
              <AlertTitle sx={{ fontWeight: 'bold' }}>
                {apiResponse.status === 'success' ? 'Submission Successful!' : 'Submission Failed'}
              </AlertTitle>
              {apiResponse.message}
              {apiResponse.data && (
                <details style={{ marginTop: '1rem' }}>
                  <summary style={{ cursor: 'pointer' }}>Details</summary>
                  <Box
                    component="pre"
                    sx={{
                      mt: 1,
                      p: 2,
                      backgroundColor: 'grey.100',
                      borderRadius: 1,
                      overflowX: 'auto',
                      fontSize: '0.8rem'
                    }}
                  >
                    {JSON.stringify(apiResponse.data, null, 2)}
                  </Box>
                </details>
              )}
            </Alert>
          </Box>
        )}
      </Card>
    </Box>
  );
}