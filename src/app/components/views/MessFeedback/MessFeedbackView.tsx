"use client";
import React, { useEffect, useMemo, useState } from "react";
import {
  Paper,
  Box,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  Button,
  Alert,
  Grid,
  Card,
  CardContent,
  Chip,
  Skeleton,
  Snackbar,
  ToggleButton,
  ToggleButtonGroup,
  Stack,
  IconButton
} from "@mui/material";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import SendIcon from "@mui/icons-material/Send";
import RestoreIcon from "@mui/icons-material/Restore";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CommentIcon from "@mui/icons-material/Comment";
import { useTheme } from "@mui/material/styles";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import {
  getListOfQuestion,
  getListOfOption,
  getMessNameAction,
  GetCheckAlreadyFilledAction
} from "@/app/actions/MessFoodFeedbackAction/getListOfQuestion";
import { useSession } from "next-auth/react";
import { getInsertFoodFeedbackDetails } from "@/app/actions/MessFoodFeedbackAction/getInsertFoodFeedbackDetails";

// Types
interface Question {
  questionId: string;
  questionText: string;
}
interface Option {
  questionId: string;
  answerId: string;
  answerText: string;
}

const BCrumb = [
  { to: "/dashboard", title: "Home" }, 
  { title: "Hostel" }
];

const labels: Record<string, string> = {
  B: "Breakfast",
  L: "Lunch",
  D: "Dinner"
};

const MessFoodFeedback: React.FC = () => {
  const theme = useTheme(); 
  const { data: session } = useSession();

  // State
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [options, setOptions] = useState<Option[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [foodType, setFoodType] = useState<string>("");
  const [comments, setComments] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [messName, setMessName] = useState("");
  const [hostelId, setHostelId] = useState<number | null>(null);
  const [filledPayload, setFilledPayload] = useState<any>(null);
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // helper to safely get token part
  const tokenPart = useMemo(() => {
    const tok = String(session?.user?.token || "");
    const parts = tok.split("NEXT2121ANG");
    return parts[1] || null;
  }, [session]);

  // Fetch initial data when token available
  useEffect(() => {
    if (!tokenPart) return;

    const loadAll = async () => {
      setLoading(true);
      try {
        // mess name
        const mRes = await getMessNameAction();
        if (mRes?.status === "success" && mRes.ApiData) {
          const dec = decryptDataforResponse(mRes.ApiData, tokenPart);
          const parsed = JSON.parse(dec);
          const payload = Array.isArray(parsed) ? parsed[0] : parsed;
          setMessName(payload?.messName ?? "");
          setHostelId(payload?.hostelId ?? null);
        }

        // questions
        const qRes = await getListOfQuestion();
        if (qRes?.status === "success" && qRes.ApiData) {
          const decQ = decryptDataforResponse(qRes.ApiData, tokenPart);
          const parsedQ: Question[] = JSON.parse(decQ);
          setQuestions(parsedQ);
        } else {
          setQuestions([]);
        }

        // options
        const oRes = await getListOfOption();
        if (oRes?.status === "success" && oRes.ApiData) {
          const decO = decryptDataforResponse(oRes.ApiData, tokenPart);
          const parsedO: Option[] = JSON.parse(decO);
          setOptions(parsedO);
        } else {
          setOptions([]);
        }
      } catch (err) {
        console.error("Error loading feedback data:", err);
        setError("Failed to load feedback form. Try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadAll();
  }, [tokenPart]);

  const checkAlreadyFilled = async (selectedType: string) => {
    if (!tokenPart) return null;
    try {
      const qRes = await GetCheckAlreadyFilledAction({ foodType: selectedType });
      if (qRes?.status === "success" && qRes.ApiData) {
        const dec = decryptDataforResponse(qRes.ApiData, tokenPart);
        const parsed = JSON.parse(dec);
        const payload = Array.isArray(parsed) ? parsed[0] : parsed;
        return payload;
      }
    } catch (err) {
      console.error("Check already filled error:", err);
    }
    return null;
  };

  const handleFoodTypeChange = async (
    _event: React.MouseEvent<HTMLElement>,
    newType: string | null
  ) => {
    if (!newType) {
      setFoodType("");
      setFilledPayload(null);
      return;
    }
    // optimistic ui
    setFoodType(newType);

    const payload = await checkAlreadyFilled(newType);
    if (payload?.id) {
      // already filled -> inform user and revert selection
      setFilledPayload(payload);
      setFoodType("");
      setSnackbarOpen(true);
    } else {
      setFilledPayload(null);
    }
  };

  const handleAnswerChange = (qId: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setAnswers((prev) => ({ ...prev, [qId]: e.target.value }));
  };
  const handleCommentsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setComments(e.target.value);
  };

  const handleSubmit = async () => {
    // validation
    if (!foodType) {
      setError("Please select a food type.");
      return;
    }
    if (!questions || questions.length === 0) {
      setError("No feedback questions available.");
      return;
    }
    for (const q of questions) {
      if (!answers[q.questionId]) {
        setError(`Please answer question ${q.questionId}.`);
        return;
      }
    }
    setError("");
    setSuccessMessage("");

    const answerIdsString = questions.map((q) => answers[q.questionId]).join(",");
    const cleanMessName = messName.includes(":") ? messName.split(":")[1].trim() : messName;


    try { 

       const token = session?.user?.token;
            if (!token) throw new Error('Token missing');
      
            const splitValue = token.split('NEXT2121ANG');
           // const payload = { ItemId: selectedItem };
            
    const payload = {
      foodType,
      comments,
      answerIds: answerIdsString,
      hostelId,
      messName: cleanMessName
    };
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await getInsertFoodFeedbackDetails(Data);
      if (response?.status === "success" && response.ApiData && tokenPart) {
        const dec = decryptDataforResponse(response.ApiData, tokenPart);
        JSON.parse(dec); // just to ensure valid response
        handleReset();
        setSuccessMessage("Feedback submitted successfully!");
      } else {
        setError(response?.message || "Submission failed.");
      }
    } catch (err) {
      console.error("Error during submission:", err);
      setError("Submission error. Try again later.");
    }
  };

  const handleReset = () => {
    setFoodType("");
    setAnswers({});
    setComments("");
    setError("");
    setSuccessMessage("");
    setFilledPayload(null);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Breadcrumb title="Mess Food Feedback" items={BCrumb} />
      <Paper elevation={4} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <RestaurantMenuIcon color="primary" fontSize="large" />
          <Box>
             <Box sx={{ flex: 1 }} />
          <Chip
            icon={<CheckCircleIcon />}
            label={hostelId ? `Hostel ${messName}` : "Hostel not set"}
            color="info"
            variant="outlined"
          />
            <Typography variant="body2" color="text.secondary">
              Share your honest feedback to help improve quality.
            </Typography>
          </Box>
        
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        <Grid size={{xs:12,md:8}}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <FormControl fullWidth margin="normal">
              <FormLabel sx={{ fontWeight: "bold" }}>Food Type</FormLabel>

              <ToggleButtonGroup
                value={foodType}
                exclusive
                onChange={handleFoodTypeChange}
                aria-label="food-type"
                size="small"
                sx={{ mt: 1 }}
              >
                <ToggleButton value="B" aria-label="breakfast" disabled={loading}>
                  B - Breakfast
                </ToggleButton>
                <ToggleButton value="L" aria-label="lunch" disabled={loading}>
                  L - Lunch
                </ToggleButton>
                <ToggleButton value="D" aria-label="dinner" disabled={loading}>
                  D - Dinner
                </ToggleButton>
              </ToggleButtonGroup>

              {filledPayload?.id && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                  {labels[filledPayload.foodType] || "Entry"} already submitted for today.
                </Alert>
              )}
            </FormControl>

            <Box sx={{ mt: 2 }}>
              {loading && (
                <Box>
                  <Skeleton variant="rectangular" height={56} sx={{ mb: 1 }} />
                  <Skeleton variant="rectangular" height={56} sx={{ mb: 1 }} />
                  <Skeleton variant="rectangular" height={56} sx={{ mb: 1 }} />
                </Box>
              )}

              {!loading && questions && questions.length === 0 && (
                <Alert severity="info">No questions available right now.</Alert>
              )}

              {!loading &&
                questions &&
                questions.map((q, idx) => (
                  <Card key={q.questionId} variant="outlined" sx={{ mb: 2 }}>
                    <CardContent>
                      <Typography sx={{ fontWeight: 700, mb: 1 }}>
                        {idx + 1}. {q.questionText}
                      </Typography>

                      <RadioGroup
                        row
                        name={q.questionId}
                        value={answers[q.questionId] || ""}
                        onChange={handleAnswerChange(q.questionId)}
                      >
                        {options
                          .filter((opt) => opt.questionId === q.questionId)
                          .map((opt) => (
                            <FormControlLabel
                              key={opt.answerId}
                              value={opt.answerId}
                              control={<Radio />}
                              label={opt.answerText}
                            />
                          ))}
                      </RadioGroup>
                    </CardContent>
                  </Card>
                ))}
            </Box>

            <TextField
              label="Additional Comments"
              value={comments}
              onChange={handleCommentsChange}
              multiline
              rows={4}
              fullWidth
              margin="normal"
              placeholder="Anything else you'd like to share..."
              InputProps={{
                startAdornment: <CommentIcon sx={{ mr: 1 }} />
              }}
            />

            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}
            {successMessage && (
              <Alert severity="success" sx={{ mt: 2 }}>
                {successMessage}
              </Alert>
            )}

            <Box display="flex" justifyContent="center" gap={2} mt={3}>
              <Button
                variant="contained"
                startIcon={<SendIcon />}
                onClick={handleSubmit}
                disabled={loading}
              >
                Submit
              </Button>
              <Button variant="outlined" startIcon={<RestoreIcon />} onClick={handleReset}>
                Reset
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid  size={{xs:12,md:4}}>
          <Paper elevation={1} sx={{ p: 2, borderRadius: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
              Tips
            </Typography>
            <Typography variant="body2" color="text.secondary">
              - Answer all questions for a valid submission.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              - Keep comments constructive and specific.
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Quick Stats
              </Typography>
              <Stack direction="row" spacing={1}>
                <Chip label={`Questions: ${questions ? questions.length : "—"}`} />
                <Chip label={`Options: ${options.length}`} />
                <Chip label={foodType ? `Selected: ${labels[foodType]}` : "No selection"} />
              </Stack>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbarOpen}
        onClose={() => setSnackbarOpen(false)}
        message="An entry for that food type already exists today."
        autoHideDuration={5000}
      />
    </Box>
  );
};

export default MessFoodFeedback;
