


// "use client";

// import Box from '@mui/material/Box';

// import Stack from '@mui/material/Stack';
// import Typography from '@mui/material/Typography';
// import Link from "next/link";
// import { loginType } from "@/app/dashboard/(DashboardLayout)/types/auth/auth";
// import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
// import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
// import { useState, useEffect } from "react";
// import { signIn } from "next-auth/react";
// import { useRouter } from 'next/navigation';
// import CircularProgress from '@mui/material/CircularProgress';
// import { Formik, Field, Form } from 'formik';
// import * as Yup from 'yup';
// import Backdrop from '@mui/material/Backdrop';
// import Loading from '@/app/loading';
// import Divider from '@mui/material/Divider';
// import FormGroup from '@mui/material/FormGroup';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import CustomCheckbox from '@/app/components/forms/theme-elements/CustomCheckbox';
// import Script from 'next/script';
// import Button from '@mui/material/Button';
// import Visibility from '@mui/icons-material/Visibility';
// import VisibilityOff from '@mui/icons-material/VisibilityOff';
// import { IconButton, InputAdornment } from '@mui/material';
// const validationSchema = Yup.object({
//   username: Yup.string().required("Username is required"),
//   password: Yup.string().required("Password is required"),
// });

// const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

// const AuthLogin = ({ title, subtitle, subtext }: loginType) => {
//   const [loginError, setLoginError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [captchaToken, setCaptchaToken] = useState<string | null>(null);
//   const router = useRouter();

//   useEffect(() => {
//     const initializeTurnstile = () => {
//       if (window.turnstile) {
//         window.turnstile.render('#turnstile-container', {
//           sitekey: recaptchaSiteKey,
//           callback: (token: string) => {
//             setCaptchaToken(token);
//           },
//           'expired-callback': () => {
//             setCaptchaToken(null);
//           },
//           'error-callback': () => {
//             setCaptchaToken(null);
//           }
//         });
//       }
//     };

//     if (window.turnstile) {
//       initializeTurnstile();
//     } else {
//       window.onloadTurnstileCallback = initializeTurnstile;
//     }

//     return () => {
//       if (window.turnstile) {
//         window.turnstile.remove('#turnstile-container');
//       }
//     };
//   }, []);


//   const handleLogin = async (values: { username: string, password: string }) => {
   
//     setLoginError('');
//     setLoading(true); 
//     setOpen(true); // Show Backdrop when login starts
    
    
//    // Trigger sign-in process with credentials
//     const result = await signIn("credentials", {
//       callbackUrl: "/dashboard",
//       username: values.username,
//       password: values.password,
//     });

//     // const response = await sendEncryptedDataToApi(values.username, values.password);
//     // console.log('Return result is ', JSON.stringify(result));

//     //router.push('/dashboard');


//     setLoading(false);  
//     setOpen(false); // Hide Backdrop when login completes

//     if (result?.error) {
//       // Handle error (e.g., invalid credentials)
//       setLoginError('Invalid Credentials');
//     } else {
//       // Handle successful login (e.g., redirect or show success message)    
//       console.log("redirect to dashboard");
//      // router.replace('/dashboard');
      
//     }
//   };

//     const [showPassword, setShowPassword] = useState(false);

//   // Toggle function for password visibility
//   const handleClickShowPassword = () => setShowPassword((prev) => !prev);
//   const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
//     event.preventDefault();
//   };
//   return (
//     <>
//       <Script
//         src="https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback"
//         strategy="afterInteractive"
//       />

//       {title && (
//         <Typography fontWeight="700" variant="h3" mb={1} ml={{ lg: 3, xs: 0 }}>
//           {title}
//         </Typography>
//       )}

//       {subtext}

//       <Box mt={3} >
//         <Divider sx={{ml:{lg:3,xs:0},mr:{lg:3,xs:0}}}>
//           <Typography
//             component="span"
//             color="textSecondary"
//             variant="h6"
//             fontWeight="400"
//             position="relative"
//             px={0}
           
//           >
//             Sign in
//           </Typography>
//         </Divider>
//       </Box>

//       <Formik
//         initialValues={{ username: '', password: '' }}
//         validationSchema={validationSchema}
//         onSubmit={handleLogin}
//       >
//         {({ values, errors, touched, isSubmitting }) => (
          // <Form>
          //   <Stack>
              
          //       <CustomFormLabel htmlFor="username" sx={{ml:{lg:3}}}>Username</CustomFormLabel>
          //     <Box sx={{display:"flex",flexDirection:"column",alignItems:"center"}}>
                
          //       <Field
          //         as={CustomTextField}
          //         id="username"
          //         name="username"
          //         variant="outlined"
          //         sx={{width:{xs:"100%",lg:"90%"}}}
          //         value={values.username}
          //         error={touched.username && Boolean(errors.username)}
          //         helperText={touched.username && errors.username}
          //       />
          //     </Box>
          //       <CustomFormLabel htmlFor="password"  sx={{ml:{lg:3}}}>Password</CustomFormLabel>
          //     {/* <Box sx={{display:"flex",flexDirection:"column",alignItems:"center"}}>
          //       <Field
          //         as={CustomTextField}
          //         id="password"
          //         name="password"
          //         type="password"
          //         variant="outlined"
          //          sx={{width:{xs:"100%",lg:"90%"}}}
          //         value={values.password}
          //         error={touched.password && Boolean(errors.password)}
          //         helperText={touched.password && errors.password}
          //       />
          //     </Box> */}


          //          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          //       <Field
          //         as={CustomTextField}
          //         id="password"
          //         name="password"
          //         type={showPassword ? "text" : "password"}  // toggle type here
          //         variant="outlined"
          //         sx={{ width: { xs: "100%", lg: "90%" } }}
          //         value={values.password}
          //         error={touched.password && Boolean(errors.password)}
          //         helperText={touched.password && errors.password}
          //         InputProps={{
          //           endAdornment: (
          //             <InputAdornment position="end">
          //               <IconButton
          //                 aria-label={showPassword ? "Hide password" : "Show password"}
          //                 onClick={handleClickShowPassword}
          //                 onMouseDown={handleMouseDownPassword}
          //                 edge="end"
          //               >
          //                 {showPassword ? <VisibilityOff /> : <Visibility />}
          //               </IconButton>
          //             </InputAdornment>
          //           )
          //         }}
          //       />
          //     </Box>

          //     <Box my={2}  justifyContent="center" >
          //       <div id="turnstile-container" style={{ transform: 'scale(0.9)', transformOrigin: 'top center' }}/>
          //     </Box>

          //     <Stack
          //       justifyContent="space-between"
          //       direction={{ xs: 'column', sm: 'row' }}
          //       alignItems="center"
          //       my={0}
          //     >
          //       {/* <FormGroup>
          //         <FormControlLabel
          //           control={<CustomCheckbox defaultChecked />}
          //           label="Remember on this Device"
          //         />
          //       </FormGroup> */}
          //       <Typography
          //         component={Link}
          //         href="/forgot-password"
          //         fontWeight="500"
          //         sx={{
          //           textDecoration: "none",
          //           color: "primary.main",
          //           ml:{lg:3}
          //         }}
          //       >
          //         Forgot Password?
          //       </Typography>
          //     </Stack>

          //     {loginError && (
          //       <Typography color="error" variant="body2" mt={2} textAlign="center">
          //         {loginError}
          //       </Typography>
          //     )}
          //   </Stack>

          //   <Box my={2} sx={{display:"flex",flexDirection:"column",alignItems:"center"}}>
          //     <Button
          //       color="primary"
          //       variant="contained"
          //       size="large"
          //       fullWidth
          //       type="submit"
          //       disabled={isSubmitting || loading || !captchaToken}
          //       sx={{ height: 40,width:{xs:"100%",lg:"90%"} ,}}
          //     >
          //       {loading ? (
          //         <CircularProgress size={24} color="inherit" />
          //       ) : (
          //         "Sign In"
          //       )}
          //     </Button>
          //   </Box>
          //   {subtitle}
          // </Form>
//         )}
//       </Formik>

//       <Backdrop
//         sx={{
//           color: '#fff',
//           zIndex: (theme) => theme.zIndex.drawer + 1,
//         }}
//         open={open}
//       >
//         <Loading />
//       </Backdrop>
//     </>
//   );
// };

// export default AuthLogin; 






// // condition based online offline




// "use client";

// import { useState, useEffect } from "react";
// import Box from "@mui/material/Box";
// import Stack from "@mui/material/Stack";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import CircularProgress from "@mui/material/CircularProgress";
// import { Formik, Field, Form } from "formik";
// import * as Yup from "yup";
// import { signIn } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
// import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
// import Visibility from "@mui/icons-material/Visibility";
// import VisibilityOff from "@mui/icons-material/VisibilityOff";
// import { IconButton, InputAdornment, TextField } from "@mui/material";
// import Divider from "@mui/material/Divider";
// import Backdrop from "@mui/material/Backdrop";
// import Loading from "@/app/loading";
// import Script from "next/script";

// const validationSchema = Yup.object({
//   username: Yup.string().required("Username is required"),
//   password: Yup.string().required("Password is required"),
// });

// const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

// // Offline math CAPTCHA component
// const OfflineCaptcha = ({ setCaptchaToken }: { setCaptchaToken: (token: string | null) => void }) => {
//   const [question, setQuestion] = useState("");
//   const [answer, setAnswer] = useState<number>(0);
//   const [input, setInput] = useState("");

//   const generateQuestion = () => {
//     const a = Math.floor(Math.random() * 10) + 1;
//     const b = Math.floor(Math.random() * 10) + 1;
//     setAnswer(a + b);
//     setQuestion(`What is ${a} + ${b}?`);
//     setInput("");
//     setCaptchaToken(null);
//   };

//   useEffect(() => {
//     generateQuestion();
//   }, []);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setInput(e.target.value);
//     if (parseInt(e.target.value) === answer) {
//       setCaptchaToken("offline-verified");
//     } else {
//       setCaptchaToken(null);
//     }
//   };

//   return (
//     <Box display="flex" flexDirection="column" alignItems="center" mt={1}>
//       <Typography fontWeight={500}>{question}</Typography>
//       <TextField
//         type="number"
//         value={input}
//         onChange={handleChange}
//         variant="outlined"
//         size="small"
//         sx={{ mt: 1, width: 100, textAlign: "center" }}
//       />
//       <Button sx={{ mt: 1, fontSize: 12 }} onClick={generateQuestion}>
//         New Question
//       </Button>
//     </Box>
//   );
// };

// const AuthLogin = ({ title, subtitle, subtext }: any) => {
//   const router = useRouter();
//   const [loginError, setLoginError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [captchaToken, setCaptchaToken] = useState<string | null>(null);
//   const [showPassword, setShowPassword] = useState(false);
//   const [isOnline, setIsOnline] = useState(navigator.onLine);
//   const [turnstileLoaded, setTurnstileLoaded] = useState(false);
//   const [showOfflineCaptcha, setShowOfflineCaptcha] = useState(false);

//   // Detect online/offline status
//   useEffect(() => {
//     const handleOnline = () => setIsOnline(true);
//     const handleOffline = () => setIsOnline(false);
//     window.addEventListener("online", handleOnline);
//     window.addEventListener("offline", handleOffline);
//     return () => {
//       window.removeEventListener("online", handleOnline);
//       window.removeEventListener("offline", handleOffline);
//     };
//   }, []);

//   // Load Cloudflare Turnstile
//   useEffect(() => {
//     if (!isOnline) {
//       setShowOfflineCaptcha(true);
//       return;
//     }

//     if (!document.getElementById("turnstile-script")) {
//       const script = document.createElement("script");
//       script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=turnstileOnLoad";
//       script.id = "turnstile-script";
//       script.async = true;
//       document.body.appendChild(script);
//     }

//     (window as any).turnstileOnLoad = () => {
//       const container = document.getElementById("turnstile-container"); // get DOM element
//       if (container && (window as any).turnstile) {
//         try {
//           (window as any).turnstile.render(container, {
//             sitekey: recaptchaSiteKey,
//             callback: (token: string) => setCaptchaToken(token),
//             "expired-callback": () => setCaptchaToken(null),
//             "error-callback": () => {
//               setCaptchaToken(null);
//               setShowOfflineCaptcha(true);
//             },
//           });
//           setTurnstileLoaded(true);
//         } catch (e) {
//           console.error(e);
//           setShowOfflineCaptcha(true);
//         }
//       } else {
//         setShowOfflineCaptcha(true);
//       }
//     };

//     // Fallback if Turnstile fails after 3 seconds
//     const fallbackTimeout = setTimeout(() => {
//       if (!turnstileLoaded) setShowOfflineCaptcha(true);
//     }, 3000);

//     return () => clearTimeout(fallbackTimeout);
//   }, [isOnline, turnstileLoaded]);

//   const handleLogin = async (values: any) => {
//     setLoginError("");
//     setLoading(true);
//     setOpen(true);

//     const result = await signIn("credentials", {
//       callbackUrl: "/dashboard",
//       username: values.username,
//       password: values.password,
//     });

//     setLoading(false);
//     setOpen(false);

//     if (result?.error) {
//       setLoginError("Invalid Credentials");
//     } else {
//       router.replace("/dashboard");
//     }
//   };

//   const handleClickShowPassword = () => setShowPassword((prev) => !prev);
//   const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault();

//   return (
//     <>
//       {title && (
//         <Typography fontWeight="700" variant="h3" mb={1} ml={{ lg: 3, xs: 0 }}>
//           {title}
//         </Typography>
//       )}
//       {subtext}

//       <Box mt={3}>
//         <Divider sx={{ ml: { lg: 3, xs: 0 }, mr: { lg: 3, xs: 0 } }}>
//           <Typography component="span" color="textSecondary" variant="h6" fontWeight="400" position="relative" px={0}>
//             Sign in
//           </Typography>
//         </Divider>
//       </Box>

//       <Formik initialValues={{ username: "", password: "" }} validationSchema={validationSchema} onSubmit={handleLogin}>
//         {({ values, errors, touched, isSubmitting }) => (
//           <Form>
//             {/* <Stack spacing={2}> */}
//               <CustomFormLabel htmlFor="username" sx={{ ml: { lg: 3 } }}>
//                 Username
//               </CustomFormLabel>
//               <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
//                 <Field
//                   as={CustomTextField}
//                   id="username"
//                   name="username"
//                   variant="outlined"
//                   sx={{ width: { xs: "100%", lg: "90%" } }}
//                   value={values.username}
//                   error={touched.username && Boolean(errors.username)}
//                   helperText={touched.username && errors.username}
//                 />
//               </Box>

//               <CustomFormLabel htmlFor="password" sx={{ ml: { lg: 3 } }}>
//                 Password
//               </CustomFormLabel>
//               <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
//                 <Field
//                   as={CustomTextField}
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   variant="outlined"
//                   sx={{ width: { xs: "100%", lg: "90%" } }}
//                   value={values.password}
//                   error={touched.password && Boolean(errors.password)}
//                   helperText={touched.password && errors.password}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <IconButton
//                           aria-label={showPassword ? "Hide password" : "Show password"}
//                           onClick={handleClickShowPassword}
//                           onMouseDown={handleMouseDownPassword}
//                           edge="end"
//                         >
//                           {showPassword ? <VisibilityOff /> : <Visibility />}
//                         </IconButton>
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </Box>

//               {/* CAPTCHA */}
//               <Box my={2} display="flex" justifyContent="center">
//                 {isOnline && !showOfflineCaptcha ? (
//                   <div id="turnstile-container" />
//                 ) : (
//                   <OfflineCaptcha setCaptchaToken={setCaptchaToken} />
//                 )}
//               </Box>

//               <Typography
//                 component="a"
//                 href="/forgot-password"
//                 fontWeight="500"
//                 sx={{ textDecoration: "none", color: "primary.main", ml: { lg: 3 } }}
//               >
//                 Forgot Password?
//               </Typography>

//               {loginError && (
//                 <Typography color="error" variant="body2" mt={2} textAlign="center">
//                   {loginError}
//                 </Typography>
//               )}
//             {/* </Stack> */}

//             <Box my={2} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
//               <Button
//                 color="primary"
//                 variant="contained"
//                 size="large"
//                 fullWidth
//                 type="submit"
//                 disabled={isSubmitting || loading || !captchaToken}
//                 sx={{ height: 40, width: { xs: "100%", lg: "90%" } }}
//               >
//                 {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
//               </Button>
//             </Box>
//             {subtitle}
//           </Form>
//         )}
//       </Formik>

//       <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={open}>
//         <Loading />
//       </Backdrop>

//       {isOnline && (
//         <Script
//           id="turnstile-script"
//           src="https://challenges.cloudflare.com/turnstile/v0/api.js?onload=turnstileOnLoad"
//           strategy="afterInteractive"
//         />
//       )}
//     </>
//   );
// };

// export default AuthLogin;


//complete offline custoner captcha

// "use client";

// import Box from '@mui/material/Box';
// import Stack from '@mui/material/Stack';
// import Typography from '@mui/material/Typography';
// import Link from "next/link";
// import { loginType } from "@/app/dashboard/(DashboardLayout)/types/auth/auth";
// import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
// import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
// import { useState } from "react";
// import { signIn } from "next-auth/react";
// import { useRouter } from 'next/navigation';
// import CircularProgress from '@mui/material/CircularProgress';
// import { Formik, Field, Form } from 'formik';
// import * as Yup from 'yup';
// import Backdrop from '@mui/material/Backdrop';
// import Loading from '@/app/loading';
// import Divider from '@mui/material/Divider';
// import Button from '@mui/material/Button';
// import Visibility from '@mui/icons-material/Visibility';
// import VisibilityOff from '@mui/icons-material/VisibilityOff';
// import { IconButton, InputAdornment, Checkbox } from '@mui/material';

// const validationSchema = Yup.object({
//   username: Yup.string().required("Username is required"),
//   password: Yup.string().required("Password is required"),
// });

// const AuthLogin = ({ title, subtitle, subtext }: loginType) => {
//   const [loginError, setLoginError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [captchaToken, setCaptchaToken] = useState<string | null>(null);
//   const [showPassword, setShowPassword] = useState(false);

//   const [captchaChecked, setCaptchaChecked] = useState(false);
//   const [captchaVerified, setCaptchaVerified] = useState(false);

//   const router = useRouter();

//   // Offline Turnstile verification
//   const handleCaptchaVerify = () => {
//     if (captchaChecked) {
//       const token = btoa(`offline-turnstile-${Date.now()}`);
//       setCaptchaToken(token);
//       setCaptchaVerified(true);
//     }
//   };

//   const handleLogin = async (values: { username: string, password: string }) => {
//     setLoginError('');
//     setLoading(true); 
//     setOpen(true); // Show Backdrop when login starts

//     const result = await signIn("credentials", {
//       callbackUrl: "/dashboard",
//       username: values.username,
//       password: values.password,
//     });

//     setLoading(false);  
//     setOpen(false); // Hide Backdrop when login completes

//     if (result?.error) {
//       setLoginError('Invalid Credentials');
//     } else {
//       console.log("redirect to dashboard");
//     }
//   };

//   const handleClickShowPassword = () => setShowPassword((prev) => !prev);
//   const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
//     event.preventDefault();
//   };

//   return (
//     <>
//       {title && (
//         <Typography fontWeight="700" variant="h3" mb={1} ml={{ lg: 3, xs: 0 }}>
//           {title}
//         </Typography>
//       )}

//       {subtext}

//       <Box mt={3} >
//         <Divider sx={{ml:{lg:3,xs:0},mr:{lg:3,xs:0}}}>
//           <Typography
//             component="span"
//             color="textSecondary"
//             variant="h6"
//             fontWeight="400"
//             position="relative"
//             px={0}
//           >
//             Sign in
//           </Typography>
//         </Divider>
//       </Box>

//       <Formik
//         initialValues={{ username: '', password: '' }}
//         validationSchema={validationSchema}
//         onSubmit={handleLogin}
//       >
//         {({ values, errors, touched, isSubmitting }) => (
//           <Form>
//             <Stack>
//               <CustomFormLabel htmlFor="username" sx={{ml:{lg:3}}}>Username</CustomFormLabel>
//               <Box sx={{display:"flex",flexDirection:"column",alignItems:"center"}}>
//                 <Field
//                   as={CustomTextField}
//                   id="username"
//                   name="username"
//                   variant="outlined"
//                   sx={{width:{xs:"100%",lg:"90%"}}}
//                   value={values.username}
//                   error={touched.username && Boolean(errors.username)}
//                   helperText={touched.username && errors.username}
//                 />
//               </Box>

//               <CustomFormLabel htmlFor="password"  sx={{ml:{lg:3}}}>Password</CustomFormLabel>
//               <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
//                 <Field
//                   as={CustomTextField}
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   variant="outlined"
//                   sx={{ width: { xs: "100%", lg: "90%" } }}
//                   value={values.password}
//                   error={touched.password && Boolean(errors.password)}
//                   helperText={touched.password && errors.password}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <IconButton
//                           aria-label={showPassword ? "Hide password" : "Show password"}
//                           onClick={handleClickShowPassword}
//                           onMouseDown={handleMouseDownPassword}
//                           edge="end"
//                         >
//                           {showPassword ? <VisibilityOff /> : <Visibility />}
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//               </Box>

//               {/* Offline Turnstile */}
//               <Box my={2} display="flex" flexDirection="column" alignItems="center">
//                 <Box sx={{
//                   border: "1px solid #ccc",
//                   borderRadius: 2,
//                   p: 2,
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   maxWidth: 300,
//                   width: "100%",
//                   mb: 1,
//                 }}>
//                   <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
//                     <Checkbox
//                       checked={captchaChecked}
//                       onChange={(e) => setCaptchaChecked(e.target.checked)}
//                     />
//                     <Typography fontWeight={500}>I'm not a robot</Typography>
//                   </Box>
//                   {!captchaVerified ? (
//                     <Button
//                       variant="outlined"
//                       size="small"
//                       onClick={handleCaptchaVerify}
//                       disabled={!captchaChecked}
//                     >
//                       Verify
//                     </Button>
//                   ) : (
//                     <Typography color="success.main" fontWeight="bold">
//                       Verified ✅
//                     </Typography>
//                   )}
//                 </Box>
//               </Box>

//               <Stack
//                 justifyContent="space-between"
//                 direction={{ xs: 'column', sm: 'row' }}
//                 alignItems="center"
//                 my={0}
//               >
//                 <Typography
//                   component={Link}
//                   href="/forgot-password"
//                   fontWeight="500"
//                   sx={{ textDecoration: "none", color: "primary.main", ml:{lg:3} }}
//                 >
//                   Forgot Password?
//                 </Typography>
//               </Stack>

//               {loginError && (
//                 <Typography color="error" variant="body2" mt={2} textAlign="center">
//                   {loginError}
//                 </Typography>
//               )}
//             </Stack>

//             <Box my={2} sx={{display:"flex",flexDirection:"column",alignItems:"center"}}>
//               <Button
//                 color="primary"
//                 variant="contained"
//                 size="large"
//                 fullWidth
//                 type="submit"
//                 disabled={isSubmitting || loading || !captchaToken}
//                 sx={{ height: 40,width:{xs:"100%",lg:"90%"} }}
//               >
//                 {loading ? (
//                   <CircularProgress size={24} color="inherit" />
//                 ) : (
//                   "Sign In"
//                 )}
//               </Button>
//             </Box>
//             {subtitle}
//           </Form>
//         )}
//       </Formik>

//       <Backdrop
//         sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
//         open={open}
//       >
//         <Loading />
//       </Backdrop>
//     </>
//   );
// };

// export default AuthLogin;





"use client";

import { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { Formik, Field, Form } from "formik";
import * as Yup from "yup";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Chip, IconButton, InputAdornment } from "@mui/material";
import Divider from "@mui/material/Divider";
import Backdrop from "@mui/material/Backdrop";
import Loading from "@/app/loading";
import Script from "next/script";
import useCaptcha from "use-offline-captcha";
import RefreshIcon from "@mui/icons-material/Refresh";
import { BorderStyleRounded } from "@mui/icons-material";
const validationSchema = Yup.object({
  username: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

// ✅ Offline CAPTCHA component with use-offline-captcha
const OfflineCaptcha = ({
  setCaptchaToken,
}: {
  setCaptchaToken: (token: string | null) => void;
}) => {
  const captchaRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");

  const userOpt = {
    type: "mixed" as const,
    length: 5 as 5, // must be 4 | 5 | 6 | 7 | 8
    sensitive: false,
    width: 200,
    height: 50,
    fontColor: "#000",
    background: "rgba(255, 255, 255, .2)",
    
  };

  const { gen, validate } = useCaptcha(
    captchaRef as React.RefObject<HTMLElement>,
    userOpt
  );

  useEffect(() => {
    if (gen) gen();
  }, [gen]);

  const handleChange = (val: string) => {
    setValue(val);

    if (val.length === userOpt.length) {
      // auto validate when input length reached
      const isValid = validate(val);
      setCaptchaToken(isValid ? "offline-verified" : null);
    } else {
      setCaptchaToken(null);
    }
  };

  const handleRefresh = () => {
    gen();
    setCaptchaToken(null);
    setValue("");
  };

  return (
   <Box  >
      {/* Captcha image */}
      <Box display="flex" gap={2}>
      <div ref={captchaRef}  />
     
      
        <Box mt={1.2}>
        <Chip onClick={handleRefresh} icon={<RefreshIcon   />   } color="primary">
        </Chip>
        </Box>
      
      </Box>
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        <Field
        as={CustomTextField}
        id="captcha"
        name="captcha"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          handleChange(e.target.value)
        }
        placeholder="Enter captcha"
        sx={{ width: { xs: "100%", lg: "100%" }, mt: 1 }}
      />
      </Box>


    </Box>
  );
};

const AuthLogin = ({ title, subtitle, subtext }: any) => {
  const router = useRouter();
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [turnstileLoaded, setTurnstileLoaded] = useState(false);
  const [showOfflineCaptcha, setShowOfflineCaptcha] = useState(false);

  // Detect online/offline
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Load Turnstile
  useEffect(() => {
    if (!isOnline) {
      setShowOfflineCaptcha(true);
      return;
    }

    (window as any).turnstileOnLoad = () => {
      const container = document.getElementById("turnstile-container");
      if (container && (window as any).turnstile) {
        try {
          (window as any).turnstile.render(container, {
            sitekey: recaptchaSiteKey,
            callback: (token: string) => setCaptchaToken(token),
            "expired-callback": () => setCaptchaToken(null),
            "error-callback": () => {
              setCaptchaToken(null);
              setShowOfflineCaptcha(true);
            },
          });
          setTurnstileLoaded(true);
        } catch (e) {
          console.error(e);
          setShowOfflineCaptcha(true);
        }
      } else {
        setShowOfflineCaptcha(true);
      }
    };

    const fallbackTimeout = setTimeout(() => {
      if (!turnstileLoaded) setShowOfflineCaptcha(true);
    }, 3000);

    return () => clearTimeout(fallbackTimeout);
  }, [isOnline, turnstileLoaded]);

  const handleLogin = async (values: any) => {
    setLoginError("");
    setLoading(true);
    setOpen(true);

    const result = await signIn("credentials", {
      callbackUrl: "/dashboard",
      username: values.username,
      password: values.password,
    });

    setLoading(false);
    setOpen(false);

    if (result?.error) {
      setLoginError("Invalid Credentials");
    } else {
      router.replace("/dashboard");
    }
  };

  return (
    <>
      {title && (
        <Typography fontWeight="700" variant="h3" mb={1} ml={{ lg: 3, xs: 0 }}>
          {title}
        </Typography>
      )}
      {subtext}

      <Box mt={3}>
        <Divider sx={{ ml: { lg: 3, xs: 0 }, mr: { lg: 3, xs: 0 } }}>
          <Typography component="span" color="textSecondary" variant="h6" fontWeight="400" px={0}>
            Sign in
          </Typography>
        </Divider>
      </Box>

      <Formik initialValues={{ username: "", password: "" }} validationSchema={validationSchema} onSubmit={handleLogin}>
        {({ values, errors, touched, isSubmitting }) => (
          <Form>
            <CustomFormLabel htmlFor="username" sx={{ ml: { lg: 3 } }}>
              Username
            </CustomFormLabel>
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Field
                as={CustomTextField}
                id="username"
                name="username"
                variant="outlined"
                sx={{ width: { xs: "100%", lg: "90%" } }}
                value={values.username}
                error={touched.username && Boolean(errors.username)}
                helperText={touched.username && errors.username}
              />
            </Box>

            <CustomFormLabel htmlFor="password" sx={{ ml: { lg: 3 } }}>
              Password
            </CustomFormLabel>
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Field
                as={CustomTextField}
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                variant="outlined"
                sx={{ width: { xs: "100%", lg: "90%" } }}
                value={values.password}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword((p) => !p)} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* CAPTCHA */}
            <Box my={2} display="flex" justifyContent="center">
              {isOnline && !showOfflineCaptcha ? (
                <div id="turnstile-container" />
                
              ) : (
                <OfflineCaptcha setCaptchaToken={setCaptchaToken} />
              )}
            </Box>

            <Typography
              component="a"
              href="/forgot-password"
              fontWeight="500"
              sx={{ textDecoration: "none", color: "primary.main", ml: { lg: 3 } }}
            >
              Forgot Password?
            </Typography>

            {loginError && (
              <Typography color="error" variant="body2" mt={2} textAlign="center">
                {loginError}
              </Typography>
            )}

            <Box my={2} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Button
                color="primary"
                variant="contained"
                size="large"
                fullWidth
                type="submit"
                disabled={isSubmitting || loading || !captchaToken}
                sx={{ height: 40, width: { xs: "100%", lg: "90%" } }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
              </Button>
            </Box>
            {subtitle}
          </Form>
        )}
      </Formik>

      <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={open}>
        <Loading />
      </Backdrop>

      {isOnline && (
        <Script
          id="turnstile-script"
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?onload=turnstileOnLoad"
          strategy="afterInteractive"
        />
      )}
    </>
  );
};

export default AuthLogin;
