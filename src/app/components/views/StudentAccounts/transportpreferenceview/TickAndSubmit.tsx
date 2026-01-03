import { Box, FormControlLabel, Checkbox, Button, Chip, Typography, Alert, Snackbar, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import React from "react";
import PopOver from "../../AcademicViews/Templates/PopOver";
import { Cancel, Check } from "@mui/icons-material";


const TickAndSubmit = ({ busRoute, transportSession, station,message,submittingTransportApplication,open,setOpen,dialogOpen,setDialogOpen }: any) => {

    const [checked, setChecked] = React.useState(false);
    // const [open, setOpen] = React.useState(false);
    return (
        <Box sx={{ p: 2, width: "100%", display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "space-between", gap: 1 }}>
            <Box>
                <FormControlLabel
                    control={<Checkbox checked={checked} onChange={() => setChecked(!checked)} />}
                    label="I have read understood the above contents of the Undertaking for availing
                        of Transport Facility and accept the same."
                />
                <Box sx={{ display: "flex", gap: 1, }}>
                    <Chip
                        label="Bus Route"
                        color={busRoute ? "success" : "error"}
                        icon={busRoute ? <Check /> : <Cancel />}
                        size="small"
                    />
                    <Chip
                        label="Transport Session"
                        color={transportSession ? "success" : "error"}
                        icon={transportSession ? <Check /> : <Cancel />}
                        size="small"
                    />
                    <Chip
                        label="Picked Station"
                        color={station?.stationid ? "success" : "error"}
                        icon={station?.stationid ? <Check /> : <Cancel />}
                        size="small"
                    />
                    {(!checked || !busRoute || !transportSession || !station?.stationid) ?
                        <Typography variant="caption" color="error" sx={{ alignSelf: "center" }}>
                            {"please "}
                            {!busRoute ? "select a bus route, " : ""}
                            {!transportSession ? "select a transport session, " : ""}
                            {!station?.stationid ? "pick a pickup station, " : ""}
                            {!checked ? "accept the undertaking to submit," : ""}
                        </Typography> : <Typography variant="caption" color="success" sx={{ alignSelf: "center" }}>
                            All set! You can submit now.
                        </Typography>}
                </Box>
            </Box>
            <Button
                variant="contained"
                color="primary"
                onClick={()=>setDialogOpen(true)}
                disabled={!checked || !busRoute || !transportSession || !station?.stationid}
                sx={{
                    borderRadius: 2,
                    padding: "8px 24px",
                    fontWeight: "bold",
                    fontSize: "1rem",
                    height: "fit-content",
                }}
            >
                Submit
            </Button>
             <Dialog
                           
                            open={dialogOpen}
                            onClose={()=>setDialogOpen(false)}
                            aria-labelledby="alert-dialog-title"
                            aria-describedby="alert-dialog-description"
                        >
                           
                            <DialogTitle id="alert-dialog-title">
                                {"Request Submit confirmation?"}
                            </DialogTitle>
                            <DialogContent>
                                <DialogContentText id="alert-dialog-description">
                                    Are you sure you want to submit your request?
                                </DialogContentText>
                            </DialogContent>
                            <DialogActions >
                                <Button  color="error" onClick={()=>setDialogOpen(false)}>No</Button>
                                <Button onClick={() =>submittingTransportApplication() } autoFocus>
                                    Yes
                                </Button>
                            </DialogActions>
                        </Dialog>

            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={() => setOpen(false)}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Alert
                    severity={message?.status == "1" ? `success` : `error`}
                    onClose={() => setOpen (false)}
                    sx={{ width: "100%" }}
                >
                    {message?.message ?? "Something went wrong"}
                </Alert>
            </Snackbar>
            {/* <PopOver title={"Undertaking"} message={"Please accept the undertaking to submit"} anchor={document.body}  /> */}
        </Box>
    )
}
export default TickAndSubmit;