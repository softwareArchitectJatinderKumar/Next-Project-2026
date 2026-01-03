

// 'use client';
// import React, { useState, useEffect } from 'react'; 
// import {
//   Card,
//   CardContent,
//   Button,
//   Typography,
//   Box,
//   Container,
//   CircularProgress,
//   Alert,
//   Paper,
//   Theme
// } from '@mui/material';
// import AccountBalanceIcon from '@mui/icons-material/AccountBalance'; 

// import { useSession } from 'next-auth/react';
// import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
// import { GetCheckOpenAction } from '@/app/actions/Hostel/ElectricityConsumptionViewAction/GetCheckOpenAction';


// const AlumniPaymentMemberships = () => {
//   const [isProcessing, setIsProcessing] = useState(false); 
//   const [message, setMessage] = useState<{
//     text: string;
//     severity: 'error' | 'success' | 'info' | 'warning';
//   } | null>(null);
//   const { data: session } = useSession();

//   // new states for eligibility
//   const [isCheckingEligibility, setIsCheckingEligibility] = useState(true);
//   const [isEligible, setIsEligible] = useState(false);


// const CheckValidAlumniMembershipStudent = async (): Promise<boolean> => { 
//   setIsCheckingEligibility(true);
//   setMessage(null);

//   try {
//       const payload = {
//         routeKey: 'hostel.CheckValidAlumniMembershipStudent',
//         method: 'Post',
//         body: {},
//         IsFormData: false,
//         IsQueryString: false
//       };
//       const token = session?.user?.token;
//       if (!token) throw new Error('Token missing');
//       const splitValue = token.split('NEXT2121ANG');
//       if (!splitValue[1]) throw new Error('Invalid token format'); 
//       const credentialsJson = JSON.stringify(payload);
//       const { Data } = encryptData(credentialsJson, splitValue[1]);
//       const response = await GetCheckOpenAction(Data);
//       if (response?.status === 'success' && response.ApiData) {
//         const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//         const parsedData = (() => {
//           try { return JSON.parse(decryptedData); } catch { return decryptedData; }
//         })();

//         const status =
//           (Array.isArray(parsedData) ? parsedData[0]?.Status || parsedData[0]?.status : null) ||
//           parsedData?.Status ||
//           parsedData?.status ||
//           null;
//         if (status === 'Valid') { 
//           setIsEligible(true);
//           setMessage({ text: 'You are eligible to pay the alumni membership fee.', severity: 'success' });
//           return true;
//         } else if (status === 'alreadymember') {
//           setIsEligible(false);
//           setMessage({ text: 'You are already an alumni association member.', severity: 'info' });
//           return false;
//         } else {
//           setIsEligible(false);
//           setMessage({ text: 'You are not eligible to access Alumni Membership payment.', severity: 'warning' });
//           return false;
//         }
//       } else {
//         throw new Error(response?.message || 'API returned an error while checking eligibility.');
//       }
//     } catch (err) {
//       const msg = err instanceof Error ? err.message : 'Eligibility check failed. Please try again.';
//       setMessage({ text: msg, severity: 'error' });
//       setIsEligible(false);
//       console.error('Eligibility check error:', err);
//       return false;
//     } finally {
//       setIsCheckingEligibility(false);
//     }
  
//   }
  
//   useEffect(() => {
//     // run eligibility check when session becomes available
//     let mounted = true;
//     if (!session) {
//       setIsCheckingEligibility(false);
//       setIsEligible(false);
//       return;
//     }
//     (async () => {
//       if (!mounted) return;
//       await CheckValidAlumniMembershipStudent();
//     })();
//     return () => { mounted = false; };
//   }, [session?.user?.token]);

//   const handlePayment = async () => {
//     if (!isEligible) {
//       setMessage({ text: 'You are not eligible to make this payment.', severity: 'warning' });
//       return;
//     }

//     setIsProcessing(true);
//     setMessage(null);

//     try {
//       const payload = {
//         routeKey: 'hostel.PayAlumniFee',
//         method: 'Post',
//         body: {},
//         IsFormData: false,
//         IsQueryString: false
//       };

//       const token = session?.user?.token;
//       if (!token) throw new Error('Token missing');

//       const splitValue = token.split('NEXT2121ANG');
//       if (!splitValue[1]) throw new Error('Invalid token format');

//       const credentialsJson = JSON.stringify(payload);
//       const { Data } = encryptData(credentialsJson, splitValue[1]);
//       const response = await GetCheckOpenAction(Data);
//       if (response?.status === 'success' && response.ApiData) {
//         const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//         const parsedData = JSON.parse(decryptedData);

//         const paymentUrl =
//           parsedData[0]?.paymentUrl ||
//           parsedData?.PaymentUrl ||
//           parsedData?.paymentURL ||
//           parsedData?.paymenturl;
//         if (paymentUrl) {
//           try {
//             const decoded = decodeURIComponent(paymentUrl);
//             window.location.assign(decoded);
//           } catch {
//             window.location.assign(paymentUrl);
//           }
//           return;
//         }
//       } else {
//         throw new Error(response?.message || 'API returned an error');
//       }
//     } catch (err) {
//       const msg = err instanceof Error ? err.message : 'Payment failed. Please try again.';
//       setMessage({ text: msg, severity: 'error' });
//       console.error('Payment error:', err);
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   return (
//     <Box sx={{
//             backgroundColor: (theme) => theme.palette.background.paper,
//             borderRadius: (theme: Theme) => Number(theme.shape.borderRadius) / 18,
    
//             p: "30px 25px 20px",
//             marginBottom: "30px",
//             position: "relative",
//             overflow: "hidden",
//           }}>
//       <Container maxWidth="sm" sx={{ py: 4 }}>
//         {isCheckingEligibility && (
//           <Alert severity="info" variant="filled" sx={{ mb: 3 }}>
//             Verifying eligibility...
//           </Alert>
//         )}

//         {message && (
//           <Alert
//             severity={message.severity}
//             color={message.severity}
//             variant="filled"
//             sx={{ mb: 3 }}
//             onClose={() => setMessage(null)}
//           >
//             {message.text}
//           </Alert>
//         )}

//         {!isCheckingEligibility && !isEligible && (
//           <Paper elevation={0} sx={{ p: 3, maxWidth: 480, mx: 'auto', mb: 3 }}>
//             <Typography variant="body1">
//               You are not eligible to access the Alumni Membership payment. If you believe this is an error, contact administration.
//             </Typography>
//           </Paper>
//         )}

//         <Paper
//           elevation={0}
//           sx={{
//             maxWidth: 420,
//             mx: 'auto',
//             borderRadius: 4,
//             overflow: 'hidden',
//             transition: 'transform 0.25s, box-shadow 0.25s',
//             '&:hover': {
//               transform: isEligible ? 'scale(1.02)' : 'none',
//               boxShadow: isEligible ? 6 : 'none'
//             }
//           }}
//         >
//           <Card
//             sx={{
//               border: 'none',
//               backgroundColor: (theme) => theme.palette.background.default,
//               boxShadow: 3,
//               opacity: isEligible ? 1 : 0.7,
//               pointerEvents: isEligible ? 'auto' : 'none'
//             }}
//           >
//             <CardContent sx={{ p: 4, textAlign: 'center' }}>
//               <Box sx={{ mb: 1, display: 'flex', justifyContent: 'center' }}>
//                 <Box sx={{
//                   width: 96,
//                   height: 96,
//                   borderRadius: '50%',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   bgcolor: (theme) => theme.palette.primary.light,
//                   boxShadow: 2
//                 }}>
//                   <AccountBalanceIcon
//                     sx={{
//                       fontSize: 44,
//                       color: (theme) => theme.palette.primary.main
//                     }}
//                   />
//                 </Box>
//               </Box>

//               <Typography
//                 variant="h6"
//                 sx={{
//                   fontWeight: 700,
//                   mb: 1,
//                   color: 'text.primary'
//                 }}
//               >
//                 Alumni Membership
//               </Typography>

//               <Typography
//                 variant="body2"
//                 sx={{
//                   mb: 1,
//                   color: 'text.secondary'
//                 }}
//               >
//                 One-time association fee
//               </Typography>

//               <Typography
//                 variant="h4"
//                 sx={{
//                   fontWeight: 800,
//                   mb: 3,
//                   color: 'success.main'
//                 }}
//               >
//                 ₹500
//               </Typography>

//               <Button
//                 id="btnPay"
//                 variant="contained"
//                 color="primary"
//                 fullWidth
//                 size="large"
//                 onClick={handlePayment}
//                 disabled={isProcessing || !isEligible}
//                 sx={{
//                   py: 1.5,
//                   borderRadius: 2,
//                   fontSize: '1.05rem',
//                   fontWeight: 700,
//                   textTransform: 'none'
//                 }}
//               >
//                 {isProcessing ? (
//                   <>
//                     <CircularProgress size={22} sx={{ mr: 1, color: 'white' }} />
//                     Processing...
//                   </>
//                 ) : (
//                   'Pay Now'
//                 )}
//               </Button>

//             </CardContent>
//           </Card>
//         </Paper>

//       </Container>
//     </Box>
//   );
// };

// export default AlumniPaymentMemberships;  



'use client';
import React, { useState, useEffect } from 'react'; 
import {
  Card,
  CardContent,
  Button,
  Typography,
  Box,
  Container,
  CircularProgress,
  Alert,
  Paper,
  useTheme,
  alpha,
  AlertTitle,
  Collapse,
  IconButton,
  Fade
} from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';
import ErrorIcon from '@mui/icons-material/Error';
import { useSession } from 'next-auth/react';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { GetCheckOpenAction } from '@/app/actions/Hostel/ElectricityConsumptionViewAction/GetCheckOpenAction';

const AlumniPaymentMemberships = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const { data: session } = useSession();
  const theme = useTheme();

  // new states for eligibility
  const [isCheckingEligibility, setIsCheckingEligibility] = useState(true);
  const [isEligible, setIsEligible] = useState(false);

  const CheckValidAlumniMembershipStudent = async (): Promise<boolean> => { 
    setIsCheckingEligibility(true); 
    setError(null);
    setInfo(null);
    setSuccess(null);

    try {
      const payload = {
        routeKey: 'hostel.CheckValidAlumniMembershipStudent',
        method: 'Post',
        body: {},
        IsFormData: false,
        IsQueryString: false
      };
      
      const token = session?.user?.token;
      if (!token) {
        setError('Authentication required. Please login again.');
        setIsEligible(false);
        return false;
      }
      
      const splitValue = token.split('NEXT2121ANG');
      if (!splitValue[1]) {
        setError('Invalid session. Please login again.');
        setIsEligible(false);
        return false;
      }
      
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetCheckOpenAction(Data);
      
      if (response?.status === 'success' && response.ApiData) {
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
              const parsedData = JSON.parse(decryptedData);

        const status =
          (Array.isArray(parsedData) ? parsedData[0]?.Status || parsedData[0]?.status : null) ||
          parsedData?.Status ||
          parsedData?.status ||
          null;
          
        if (status === 'Valid') { 
          setIsEligible(true);
          setSuccess('You are eligible for Alumni Membership!');
          return true;
        } else if (status === 'alreadymember') { 
          setIsEligible(false);
          setInfo('You are already an alumni association member. Thank you for your membership!');
          return false;
        } else {
          setIsEligible(false);
          setError('You are not currently eligible for Alumni Membership. Please contact administration if you believe this is an error.');
          return false;
        }
      } else {
        throw new Error(response?.message || 'Unable to verify eligibility at this time.');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Eligibility check failed. Please try again.';
      setError(message);
      setIsEligible(false);
      console.error('Eligibility check error:', err);
      return false;
    } finally {
      setIsCheckingEligibility(false);
    }
  }
  
  useEffect(() => {
    let mounted = true;
    if (!session) {
      setIsCheckingEligibility(false);
      setIsEligible(false);
      setInfo('Please sign in to check your alumni membership eligibility.');
      return;
    }
    
    (async () => {
      if (!mounted) return;
      await CheckValidAlumniMembershipStudent();
    })();
    
    return () => { mounted = false; };
  }, [session?.user?.token]);

  const handlePayment = async () => {
    if (!isEligible) {
      setError('You are not eligible to make this payment.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setSuccess(null);
    setInfo('Initiating payment process...');

    try {
      const payload = {
        routeKey: 'hostel.PayAlumniFee',
        method: 'Post',
        body: {},
        IsFormData: false,
        IsQueryString: false
      };

      const token = session?.user?.token;
      if (!token) throw new Error('Authentication required');

      const splitValue = token.split('NEXT2121ANG');
      if (!splitValue[1]) throw new Error('Invalid session');

      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetCheckOpenAction(Data);
      
      if (response?.status === 'success' && response.ApiData) {
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);

        const paymentUrl =
          parsedData[0]?.paymentUrl ||
          parsedData?.PaymentUrl ||
          parsedData?.paymentURL ||
          parsedData?.paymenturl;
          
        if (paymentUrl) {
          setSuccess('Redirecting to secure payment gateway...');
          setTimeout(() => {
            try {
              const decoded = decodeURIComponent(paymentUrl);
              window.location.assign(decoded);
            } catch {
              window.location.assign(paymentUrl);
            }
          }, 1500);
          return;
        } else {
          throw new Error('Payment gateway not available');
        }
      } else {
        throw new Error(response?.message || 'Payment initiation failed');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Payment failed. Please try again.';
      setError(message);
      setInfo(null);
      console.error('Payment error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const getAlertSeverity = (type: 'error' | 'success' | 'info') => {
    switch(type) {
      case 'error': return theme.palette.error.main;
      case 'success': return theme.palette.success.main;
      case 'info': return theme.palette.info.main;
      default: return theme.palette.info.main;
    }
  };

  return (
    <Box sx={{
      backgroundColor: alpha(theme.palette.primary.main, 0.03),
      borderRadius: 2,
      p: 4,
      mb: 4,
      position: 'relative',
      overflow: 'hidden',
      border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
      boxShadow: theme.shadows[1],
      '&:before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
      }
    }}>
      <Container maxWidth="sm" sx={{ py: 2 }}>
        {/* Messages Container */}
        <Box sx={{ mb: 3 }}>
          <Collapse in={!!info}>
            <Alert
              severity="info"
              icon={<InfoIcon />}
              sx={{
                mb: 2,
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.info.main, 0.1),
                border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                color: theme.palette.info.dark,
                '& .MuiAlert-icon': {
                  color: theme.palette.info.main,
                }
              }}
              action={
                <IconButton
                  aria-label="close"
                  color="inherit"
                  size="small"
                  onClick={() => setInfo(null)}
                >
                  <CloseIcon fontSize="inherit" />
                </IconButton>
              }
            >
              <AlertTitle>Information</AlertTitle>
              {info}
            </Alert>
          </Collapse>

          <Collapse in={!!error}>
            <Alert
              severity="error"
              icon={<ErrorIcon />}
              sx={{
                mb: 2,
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.error.main, 0.1),
                border: `1px solid ${alpha(theme.palette.error.main, 0.2)}`,
                color: theme.palette.error.dark,
                '& .MuiAlert-icon': {
                  color: theme.palette.error.main,
                }
              }}
              action={
                <IconButton
                  aria-label="close"
                  color="inherit"
                  size="small"
                  onClick={() => setError(null)}
                >
                  <CloseIcon fontSize="inherit" />
                </IconButton>
              }
            >
              <AlertTitle>Error</AlertTitle>
              {error}
            </Alert>
          </Collapse>

          <Collapse in={!!success}>
            <Alert
              severity="success"
              icon={<CheckCircleIcon />}
              sx={{
                mb: 2,
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.success.main, 0.1),
                border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                color: theme.palette.success.dark,
                '& .MuiAlert-icon': {
                  color: theme.palette.success.main,
                }
              }}
              action={
                <IconButton
                  aria-label="close"
                  color="inherit"
                  size="small"
                  onClick={() => setSuccess(null)}
                >
                  <CloseIcon fontSize="inherit" />
                </IconButton>
              }
            >
              <AlertTitle>Success</AlertTitle>
              {success}
            </Alert>
          </Collapse>

          {isCheckingEligibility && (
            <Alert
              severity="info"
              sx={{
                mb: 2,
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.info.main, 0.1),
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <CircularProgress size={20} />
                <Typography variant="body2">Verifying your eligibility for alumni membership...</Typography>
              </Box>
            </Alert>
          )}
        </Box>

        {/* Payment Card */}
        <Fade in={!isCheckingEligibility} timeout={500}>
          <Paper
            elevation={0}
            sx={{
              maxWidth: 420,
              mx: 'auto',
              borderRadius: 3,
              overflow: 'hidden',
              transform: isEligible ? 'translateY(0)' : 'translateY(8px)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              opacity: isEligible ? 1 : 0.7,
              border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              backgroundColor: theme.palette.background.paper,
              position: 'relative',
              '&:hover': {
                transform: isEligible ? 'translateY(-4px) scale(1.01)' : 'translateY(8px)',
                boxShadow: isEligible ? theme.shadows[8] : theme.shadows[1],
              }
            }}
          >
            <Card sx={{ border: 'none', backgroundColor: 'transparent' }}>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                {/* Icon with background */}
                <Box sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  mb: 3
                }}>
                  <Box sx={{
                    p: 2,
                    borderRadius: '50%',
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    display: 'inline-flex',
                    position: 'relative',
                    '&:after': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      borderRadius: '50%',
                      border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                      animation: 'ripple 2s infinite',
                    }
                  }}>
                    <AccountBalanceIcon
                      sx={{
                        fontSize: 60,
                        color: theme.palette.primary.main,
                      }}
                    />
                  </Box>
                </Box>

                {/* Title */}
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    color: theme.palette.text.primary,
                    background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    backgroundClip: 'text',
                    textFillColor: 'transparent',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  LPU Alumni Association
                </Typography>

                <Typography
                  variant="subtitle1"
                  sx={{
                    mb: 3,
                    color: theme.palette.text.secondary,
                    fontWeight: 500,
                  }}
                >
                  Lifetime Membership
                </Typography>

                {/* Amount */}
                <Box sx={{
                  mb: 4,
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.success.main, 0.1),
                  border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                  display: 'inline-block',
                }}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: 800,
                      color: theme.palette.success.dark,
                      lineHeight: 1,
                    }}
                  >
                    ₹500
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: theme.palette.text.secondary,
                      fontWeight: 500,
                    }}
                  >
                    One-time payment
                  </Typography>
                </Box>

                {/* Eligibility Badge */}
                {!isEligible && !isCheckingEligibility && (
                  <Box sx={{
                    mb: 3,
                    p: 1.5,
                    borderRadius: 1,
                    backgroundColor: alpha(theme.palette.warning.main, 0.1),
                    border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                  }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: theme.palette.warning.dark,
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 1,
                      }}
                    >
                      <ErrorIcon fontSize="small" />
                      Payment not available
                    </Typography>
                  </Box>
                )}

                {/* Payment Button */}
                <Button
                  id="btnPay"
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handlePayment}
                  disabled={isProcessing || !isEligible}
                  sx={{
                    py: 2,
                    borderRadius: 2,
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    textTransform: 'none',
                    letterSpacing: 0.5,
                    background: isEligible 
                      ? `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`
                      : theme.palette.action.disabledBackground,
                    color: isEligible ? theme.palette.primary.contrastText : theme.palette.text.disabled,
                    boxShadow: isEligible ? theme.shadows[4] : 'none',
                    '&:hover': {
                      background: isEligible 
                        ? `linear-gradient(45deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`
                        : theme.palette.action.disabledBackground,
                      boxShadow: isEligible ? theme.shadows[8] : 'none',
                      transform: isEligible ? 'translateY(-2px)' : 'none',
                    },
                    '&:disabled': {
                      background: theme.palette.action.disabledBackground,
                      color: theme.palette.text.disabled,
                    },
                    transition: 'all 0.2s ease-in-out',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:after': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                      transition: 'left 0.5s',
                    },
                    '&:hover:after': {
                      left: '100%',
                    }
                  }}
                >
                  {isProcessing ? (
                    <>
                      <CircularProgress size={24} sx={{ mr: 2, color: 'inherit' }} />
                      Processing Payment...
                    </>
                  ) : (
                    'Pay Now'
                  )}
                </Button>

              </CardContent>
            </Card>
          </Paper>
        </Fade>

 
      </Container>

      <style jsx global>{`
        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </Box>
  );
};

export default AlumniPaymentMemberships;