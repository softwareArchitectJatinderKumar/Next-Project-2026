// 'use client';
// import React, { use, useEffect, useRef } from 'react';
// import { useSearchParams, useRouter } from 'next/navigation';
// import { Box, Container, Typography, Button, Paper } from '@mui/material';
// import { Session } from 'node:inspector/promises';
// import { useSession } from 'next-auth/react';
// import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
// import { GetCheckOpenAction } from '@/app/actions/Hostel/ElectricityConsumptionViewAction/GetCheckOpenAction';

// export default function PaymentCallbackPage() {
//   const searchParams = useSearchParams();
//   const router = useRouter();
//     const { data: session } = useSession();
//   const calledRef = useRef(false);
//   const paramsObj: Record<string, string> = {};
//   if (searchParams) {
//     for (const [key, value] of searchParams.entries()) {
//       paramsObj[key] = value;
//     }
//   }

// useEffect(() => {
//     // only run once and only when session is available and we have an order id
//     if (!session) return;
//     if (calledRef.current) return;
//     if (!paramsObj['id']) return;

//     calledRef.current = true;
//     GetPaymentupdateStatus();
//   }, [session, /* paramsObj is stable here because built from searchParams */]);



//    const GetPaymentupdateStatus = async () => {
//     debugger;
//           try {
  
//               const payload = {
//                   routeKey: "hostel.UpdateAlumniPaymentStatus",
//                   method: "Post",
//                   body: {
//                   orderId: paramsObj['id'],
//                   },
//                   IsFormData: false,
//                   IsQueryString: false,
//               };
//               const token = session?.user?.token;
//               if (!token) throw new Error("Token missing");
  
//               const splitValue = token.split("NEXT2121ANG");
//               const credentialsJson = JSON.stringify(payload);
//               const { Data } = encryptData(credentialsJson, splitValue[1]);
//               const response = await GetCheckOpenAction(Data);
//               if (response?.status === "success" && response.ApiData) {
//                   const splitValue = String(session?.user?.token).split("NEXT2121ANG");
//                   const decryptedData = decryptDataforResponse(
//                       response.ApiData,
//                       splitValue[1]
//                   );
//                   const parsedData = JSON.parse(decryptedData);
//                     console.log("Payment status updated:", parsedData);
  
//               }
//           } catch (error) {
//               console.error("Error fetching Student Info:", error);
//           }
//       };
  
//   const handleContinue = () => {
//     // customize destination as needed
//     router.push('/alumni');
//   };

//   return (
//     <Box sx={{ minHeight: '100vh', bgcolor: '#f7fafc', display: 'flex', alignItems: 'center' }}>
//       <Container maxWidth="sm">
//         <Paper sx={{ p: 4 }}>
//           <Typography variant="h6" sx={{ mb: 2 }}>
//             Payment callback received
//           </Typography>

//           <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', mb: 3 }}>
//             {/* {JSON.stringify(paramsObj, null, 2)} */}
//             Payment status has been updated successfully.
//           </Typography>

//           <Button variant="contained" onClick={handleContinue}>
//             Continue
//           </Button>
//         </Paper>
//       </Container>
//     </Box>
//   );
// } 




'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Box, Container, Typography, Button, Paper, Stack, Divider, Chip, Alert, IconButton, Tooltip } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useSession } from 'next-auth/react';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { GetCheckOpenAction } from '@/app/actions/Hostel/ElectricityConsumptionViewAction/GetCheckOpenAction';

// ...existing code...
export default function PaymentCallbackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data: session } = useSession();
  const calledRef = useRef(false);

  const [payment, setPayment] = useState<{ status?: string | null; transactionId?: string | null } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const paramsObj: Record<string, string> = {};
  if (searchParams) {
    for (const [key, value] of searchParams.entries()) {
      paramsObj[key] = value;
    }
  }

  useEffect(() => {
    if (!session) return;
    if (calledRef.current) return;
    if (!paramsObj['id']) return;

    calledRef.current = true;
    GetPaymentupdateStatus();
  }, [session?.user?.token]);

  const GetPaymentupdateStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        routeKey: "hostel.UpdateAlumniPaymentStatus",
        method: "Post",
        body: {
          orderId: paramsObj['id'],
        },
        IsFormData: false,
        IsQueryString: false,
      };
      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetCheckOpenAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const splitValue2 = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue2[1]);
        const parsedData = JSON.parse(decryptedData);

        // API returns: public string? TransactionId { get; set; } public string? Status { get; set; } 
        const status = parsedData[0]?.status ?? parsedData?.status ?? null;
        const transactionId = parsedData?.transactionId ?? parsedData[0]?.transactionId ?? null;

        setPayment({ status, transactionId });
      } else {
        setError('Failed to update payment status.');
      }
    } catch (err: any) {
      setError(err?.message ?? 'An unexpected error occurred.');
      console.error("Error fetching Student Info:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    router.push('/dashboard');
  };

  const copyToClipboard = async (text?: string | null) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
  };

  const statusChip = (s?: string | null) => {
    const normalized = String(s ?? '').toLowerCase();
    if (!s) return <Chip label="Unknown" color="default" />;
    if (['success', 'paid', 'completed'].includes(normalized)) {
      return <Chip icon={<CheckCircleOutlineIcon />} label={s} color="success" />;
    }
    if (['failed', 'error', 'declined'].includes(normalized)) {
      return <Chip icon={<ErrorOutlineIcon />} label={s} color="error" />;
    }
    return <Chip label={s} color="warning" />;
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f7fafc', display: 'flex', alignItems: 'center' }}>
      <Container maxWidth="sm">
        <Paper sx={{ p: 4 }}>
          <Stack spacing={2}>
            <Typography variant="h6">Payment callback received</Typography>

            {loading && <Alert severity="info">Updating payment status...</Alert>}
            {error && <Alert severity="error">{error}</Alert>}

            {!loading && payment && (
              <>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Typography variant="subtitle1">Status:</Typography>
                  {statusChip(payment.status)}
                </Stack>

                <Divider />

                <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                  <div>
                    <Typography variant="subtitle2" color="text.secondary">Transaction ID</Typography>
                    <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>{payment.transactionId ?? '—'}</Typography>
                  </div>
                  <Stack direction="row" spacing={1}>
                    <Tooltip title="Copy transaction id">
                      <span>
                        <IconButton
                          size="small"
                          onClick={() => copyToClipboard(payment.transactionId)}
                          disabled={!payment.transactionId}
                        >
                          <ContentCopyIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Button variant="contained" onClick={handleContinue}>Continue</Button>
                  </Stack>
                </Stack>
              </>
            )}

            {!loading && !payment && !error && (
              <Typography variant="body2" color="text.secondary">No payment information available.</Typography>
            )}

            {/* fallback continue for cases where user wants to proceed immediately */}
            {!loading && (
              <Box sx={{ display: payment ? 'none' : 'block', mt: 1 }}>
                <Button variant="outlined" onClick={handleContinue}>Continue</Button>
              </Box>
            )}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
