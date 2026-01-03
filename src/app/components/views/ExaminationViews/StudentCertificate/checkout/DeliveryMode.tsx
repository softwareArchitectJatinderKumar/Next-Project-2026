import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Radio from "@mui/material/Radio";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
import { Button, InputAdornment, OutlinedInput } from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  IconAddressBook,
  IconHome,
  IconPhone,
  IconPin,
  IconUser,
  IconWorld,
} from "@tabler/icons-react";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";

interface deliveryType {
  id: number;
  title: string;
  description: string;
}

interface paymentType {
  value: string;
  title: string;
  description: string;
  icons: string;
}
interface ThirdStepProps {
  deliveryMode: number | null;
  onNext: () => void;
  setDeliveryOption: (value: string) => void;
  setPaymentMethod: (value: string) => void;
  setConsentInfo: (data: any) => void;
  setPostalAddress: (data: any) => void;
  setDeliveryCharge: (amount: number) => void;
}

const Delivery: deliveryType[] = [
  {
    id: 1,
    title: "Express (₹500.00)",
    description: "Delivered on Early Time",
  },
  {
    id: 2,
    title: "Normal Mode  (₹0)",
    description: "Delivered on Regular Time",
  },
];

const DeliveryOptionPost: deliveryType[] = [
  {
    id: 1,
    title: "Domestic (₹500.00)",
    description: "Delivery within India.",
  },
  {
    id: 2,
    title: "International (₹3000.00)",
    description: "Delivery to international addresses",
  },
];

const Payment: paymentType[] = [
  {
    value: "Online Payment",
    title: "Credit / Debit Card / UPI",
    description: "We support Mastercard, Visa and Rupay.",
    icons: "/images/backgrounds/mastercard.svg",
  },
];

const DeliveryAddressMode = ({
  deliveryMode,
  onNext,
  setDeliveryOption,
  setPaymentMethod,
  setConsentInfo,
  setPostalAddress,
  setDeliveryCharge,
}: ThirdStepProps) => {
  const [selectedValue, setSelectedValue] = React.useState(0);
  const [selectedPyament, setSelectedPyament] = React.useState("");
  const today = new Date();

  // min = tomorrow
  const minDate = new Date();
  minDate.setDate(today.getDate() + 1);

  // max = 3 days ahead
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 3);

  // Disable Sundays & 2nd Saturdays
  const shouldDisableDate = (date: Date) => {
    const day = date.getDay(); // 0=Sun, 6=Sat
    const dateNum = date.getDate();

    if (day === 0) return true; // disable Sunday
    if (day === 6 && dateNum >= 8 && dateNum <= 14) return true; // disable 2nd Saturday
    return false;
  };

  const handleDChange = (event: React.ChangeEvent<HTMLInputElement>) => {

    const value = parseInt(event.target.value);
    setSelectedValue(value);
    const selectedTitle =
      deliveryMode === 1
        ? Delivery.find((d) => d.id === value)?.title
        : DeliveryOptionPost.find((d) => d.id === value)?.title;

    if (selectedTitle) {
      setDeliveryOption(selectedTitle); // <-- Lifts to parent
    }
    if (deliveryMode === 1) {
      setDeliveryCharge(value === 1 ? 500 : 0); // Express or Normal
    } else if (deliveryMode === 3) {
      setDeliveryCharge(value === 1 ? 500 : 3000); // Domestic or International
    }
  };

  const handlePChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSelectedPyament(value);
    const selectedTitle = Payment.find((p) => p.value === value)?.title;
    if (selectedTitle) {
      setPaymentMethod(selectedTitle); // <-- Lifts to parent
    }
  };

  if (deliveryMode === 1) {
    return (
      <>
        {/* Delivery Option */}
        <Grid container spacing={1} >
          {/* Delivery Option */}
          <Grid size={{ xs: 12, md: 12 }}>
            <Paper variant="outlined" sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Delivery Option
              </Typography>
              <Grid container spacing={2}>
                {Delivery.map((option) => (
                  <Grid size={{ xs: 12 }} key={option.id}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        borderColor:
                          selectedValue === option.id ? "primary.main" : "",
                        backgroundColor:
                          selectedValue === option.id ? "primary.light" : "",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        handleDChange({
                          target: { value: option.id.toString() },

                        } as React.ChangeEvent<HTMLInputElement>)
                      }
                    >
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Radio
                          checked={selectedValue === option.id}
                          onChange={handleDChange}
                          value={option.id}
                          name="delivery"
                          inputProps={{ "aria-label": option.title }}
                        />
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {option.title}
                          </Typography>
                          <Typography variant="body2">
                            {option.description}
                          </Typography>
                        </Box>
                      </Stack>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} ></Grid>
          {deliveryMode === 1 && selectedValue === 2 && (
            <Paper variant="outlined" sx={{ p: 3, mt: 2 }}>
              <Typography variant="h6" gutterBottom>
                Select Delivery Date
              </Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Delivery Date"
                  minDate={minDate}
                  maxDate={maxDate}
                  shouldDisableDate={shouldDisableDate}
                  onChange={(newValue) => {
                    setConsentInfo((prev: any) => ({
                      ...prev,
                      deliveryDate: newValue ? newValue.toISOString().slice(0, 10) : "",
                    }));
                  }}
                  slotProps={{
                    textField: { fullWidth: true }
                  }}
                />
              </LocalizationProvider>

              <Typography variant="caption" color="text.secondary" mt={1}>
                You can select a delivery date from today up to three days ahead.
              </Typography>
            </Paper>)}

        </Grid>
        {/* </Grid > */}
      </>
    );
  } else if (deliveryMode === 2) {
    return (
      <>
        <Paper variant="outlined" sx={{ p: 3, mt: 4 }}>
          <Typography variant="h6">Consent Form</Typography>
          <Grid container spacing={3} mb={2}>
            <Grid
              size={{
                lg: 6,
                md: 12,
                sm: 12,
              }}
            >
              <CustomFormLabel htmlFor="fname">Student Name</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconUser />
                  </InputAdornment>
                }
                id="fname"
                placeholder="Name"
                fullWidth
                onChange={(e) =>
                  setConsentInfo((prev: any) => ({
                    ...prev,
                    studentName: e.target.value,
                  }))
                }
              />
              <CustomFormLabel htmlFor="fbank">Father Name</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconUser />
                  </InputAdornment>
                }
                id="fbank"
                placeholder="Father Name"
                fullWidth
                onChange={(e) =>
                  setConsentInfo((prev: any) => ({
                    ...prev,
                    fatherName: e.target.value,
                  }))
                }
              />
            </Grid>
            <Grid
              size={{
                lg: 6,
                md: 12,
                sm: 12,
              }}
            >
              <CustomFormLabel htmlFor="facount">
                Authorized Person's Name
              </CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconUser />
                  </InputAdornment>
                }
                id="facount"
                placeholder=" Authorized Person's Name"
                fullWidth
                onChange={(e) =>
                  setConsentInfo((prev: any) => ({
                    ...prev,
                    authorizedPerson: e.target.value,
                  }))
                }
              />
              <CustomFormLabel htmlFor="fifsc">
                Name of Guardian (Authorized Person)
              </CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconUser />
                  </InputAdornment>
                }
                id="fifsc"
                placeholder="Enter Guardian Name"
                fullWidth
                onChange={(e) =>
                  setConsentInfo((prev: any) => ({
                    ...prev,
                    guardianName: e.target.value,
                  }))
                }
              />
            </Grid>
            <Grid
              size={{
                lg: 6,
                md: 12,
                sm: 12,
              }}
              mt={"-25px"}
            >
              <CustomFormLabel htmlFor="facount">
                ID Proof Number
              </CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconAddressBook />
                  </InputAdornment>
                }
                id="facount"
                placeholder="Aadhar / Voter ID / Passport"
                fullWidth
                onChange={(e) =>
                  setConsentInfo((prev: any) => ({
                    ...prev,
                    idProof: e.target.value,
                  }))
                }
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight={"bold"}
              >
                The opted ID proof should be shown by the authorized person for
                verification at the time of collection of certificate(s) from
                the university.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight={"bold"}
                mt={0.5}
              >
                I confirm that the authorized person has the authority to sign
                on acknowledgment of the certificate(s). I will be fully
                responsible for any loss or misplacement of documents after
                collection.
              </Typography>
            </Grid>
          </Grid>


        </Paper>
        <Paper variant="outlined" sx={{ p: 3, mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            Select Delivery Date
          </Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Delivery Date"
              minDate={minDate}
              maxDate={maxDate}
              shouldDisableDate={shouldDisableDate}
              onChange={(newValue) => {
                setConsentInfo((prev: any) => ({
                  ...prev,
                  deliveryDate: newValue ? newValue.toISOString().slice(0, 10) : "",
                }));
              }}
              slotProps={{
                textField: { fullWidth: true }
              }}
            />
          </LocalizationProvider>

          <Typography variant="caption" color="text.secondary" mt={1}>
            You can select a delivery date from today up to three days ahead.
          </Typography>
        </Paper>
      </>
    );
  } else if (deliveryMode === 3) {
    return (
      <>
        <Paper variant="outlined" sx={{ p: 3, mt: 4 }}>
          <Typography variant="h6">Delivery Option</Typography>
          <Grid container spacing={3} mt={1}>
            {DeliveryOptionPost.map((option) => (
              <Grid
                key={option.id}
                size={{
                  lg: 6,
                  xs: 12,
                }}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    borderColor:
                      selectedValue === option.id ? "primary.main" : "",
                    backgroundColor:
                      selectedValue === option.id ? "primary.light" : "",
                  }}
                >
                  <Stack direction={"row"} alignItems="center" gap={1}>
                    <Radio
                      checked={selectedValue === option.id}
                      onChange={handleDChange}
                      value={option.id}
                      name="radio-buttons"
                      inputProps={{ "aria-label": option.title }}
                    />
                    <Box>
                      <Typography variant="h6">{option.title}</Typography>
                      <Typography variant="subtitle2">
                        {option.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>
        <Paper variant="outlined" sx={{ p: 3, mt: 4 }}>
          <Typography variant="h6">Delivery Address</Typography>
          <Grid container spacing={3} mb={2}>
            <Grid
              size={{
                lg: 6,
                md: 12,
                sm: 12,
              }}
            >
              <CustomFormLabel htmlFor="fname">Name</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconUser />
                  </InputAdornment>
                }
                id="fname"
                placeholder="Name"
                fullWidth
                onChange={(e) =>
                  setPostalAddress((prev: any) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
              />
              <CustomFormLabel htmlFor="fbank">Mobile No</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconPhone />
                  </InputAdornment>
                }
                id="fbank"
                placeholder="Mobile No"
                fullWidth
                onChange={(e) => {
                  setPostalAddress((prev: any) => ({
                    ...prev,
                    mobileNo: e.target.value,
                  }));
                }}
              />
            </Grid>
            <Grid
              size={{
                lg: 6,
                md: 12,
                sm: 12,
              }}
            >
              <CustomFormLabel htmlFor="facount">Country</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconWorld />
                  </InputAdornment>
                }
                id="facount"
                placeholder="Country"
                fullWidth
                onChange={(e) =>
                  setPostalAddress((prev: any) => ({
                    ...prev,
                    country: e.target.value,
                  }))
                }
              />
              <CustomFormLabel htmlFor="fifsc">State</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconWorld />
                  </InputAdornment>
                }
                id="fifsc"
                placeholder="State"
                fullWidth
                onChange={(e) => {
                  setPostalAddress((prev: any) => ({
                    ...prev,
                    state: e.target.value,
                  }));
                }}
              />
            </Grid>
            <Grid
              size={{
                lg: 6,
                md: 12,
                sm: 12,
              }}
              mt={"-25px"}
            >
              <CustomFormLabel htmlFor="facount">City</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconHome />
                  </InputAdornment>
                }
                id="facount"
                placeholder="City"
                fullWidth
                onChange={(e) =>
                  setPostalAddress((prev: any) => ({
                    ...prev,
                    city: e.target.value,
                  }))
                }
              />
            </Grid>
            <Grid
              size={{
                lg: 6,
                md: 12,
                sm: 12,
              }}
              mt={"-25px"}
            >
              <CustomFormLabel htmlFor="fifsc">PinCode</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconPin />
                  </InputAdornment>
                }
                id="fifsc"
                placeholder="Pin Code"
                fullWidth
                onChange={(e) =>
                  setPostalAddress((prev: any) => ({
                    ...prev,
                    pin: e.target.value,
                  }))
                }
              />
            </Grid>
            <Grid
              size={{
                sm: 12,
              }}
              mt={"-25px"}
            >
              <CustomFormLabel htmlFor="fifsc">Address</CustomFormLabel>
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">
                    <IconAddressBook />
                  </InputAdornment>
                }
                id="fifsc"
                placeholder="Address"
                fullWidth
                rows={1}
                multiline
                onChange={(e) =>
                  setPostalAddress((prev: any) => ({
                    ...prev,
                    address: e.target.value,
                  }))
                }
              />
            </Grid>
          </Grid>
        </Paper>
      </>
    );
  }
};

export default DeliveryAddressMode;
