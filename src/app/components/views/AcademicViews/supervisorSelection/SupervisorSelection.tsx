'use client'
import { Box, Button, CircularProgress, Divider, FormControl, Grid, InputLabel, Link, List, ListItem, MenuItem, Select, Stack, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import CardContainer from "../Templates/CardContainer";
import { Discipline, LastDateForSupervisorSelection, Supervisor } from "@/app/api/interfaces/academicaffair/supervisorSelection/interfaces";
import SupervisorTile from "./Templates/SupervisorTile";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import { IconDeviceWatchCheck, IconDeviceWatchSearch, IconDownload, IconUserStar, IconLink } from "@tabler/icons-react";
import SupervisorInfoPanel from "./Templates/SupervisorInfoPanel";
import BookSlot from "./BookSlot";
import BookedSlot from "./BookedSlot";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getDisciplines, getLastDateForSupervisorSelection, getSupervisors } from "@/app/actions/academicActions/SupervisorSelection";
import LoadingForAcademicAffair from "../Templates/LoadingForAcademicAffair";
const SupervisorSelection = () => {
    const [lastDate, setLastDate] = useState<LastDateForSupervisorSelection[]>([]);
    const [disciplines, setDisciplines] = useState<Discipline[]>([]);
    const [selectedDiscipline, setSelectedDiscipline] = useState<string>("");
    const [specialization, setSpecialization] = useState<string>("");
    const [supervisors, setSupervisors] = useState<Supervisor[]>([]);
    const [openProfileDialog, setOpenProfileDialog] = useState<boolean>(false);
    const [openBookSlotDialog, setOpenBookSlotDialog] = useState<boolean>(false);
    const [openBookedSlotDialog, setOpenBookedSlotDialog] = useState<boolean>(false);
    const [openForms, setOpenForms] = useState<boolean>(false);
    const [selectedSupervisor, setSelectedSupervisor] = useState<Supervisor | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchLoad, setSearchLoad] = useState<boolean>(false);
    const { data: session } = useSession();
    const getLastDate = async () => {
        try {

            const formFields = { VId: 0 };

            if (!session?.user?.token) {
                throw new Error("Token is undefined");
            }
            else
            {
            const splitValue1 = session.user.token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(formFields);
            const { Data } = encryptData(credentialsJson, splitValue1[1]);

            const response = await getLastDateForSupervisorSelection(Data);
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            setLastDate(parsedData);
            }
        }
        catch (error) { }
        finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        if(session?.user?.token)
        {
        getLastDate()
        }
    }, [session]);
    useEffect(() => {
        const getDisciplinesData = async () => {
            const response = await getDisciplines();
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            setDisciplines(parsedData);
        }
        if (lastDate.length > 0) {
            getDisciplinesData();
        }
    }, [lastDate]);
    useEffect(() => {
        if (disciplines.length > 0) {
            setSelectedDiscipline(disciplines[0].Discipline);
        }
    }, [disciplines]);
    useEffect(() => {
        if (!openBookSlotDialog) {
            handleSearch();
        }
    }, [openBookSlotDialog]);
    const handleSearch = () => {
        const getSupervisorsData = async () => {
            try {
                setSearchLoad(true);
                setSupervisors([]);
                var formfields;
                if (specialization !== "") {
                    setSelectedDiscipline("");
                    formfields = { Area: specialization }
                }
                else {
                    formfields = { Discipline: selectedDiscipline };
                }
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisors(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisors(parsedData);
            }
            catch (error) {

            } finally {
                setSearchLoad(false);
            }
        }
        if (selectedDiscipline === "" && specialization === "") {
            return;
        }
        getSupervisorsData();
    }
    const clearSearchParameters = () => {
        setSelectedDiscipline("");
        setSpecialization("");
        setSupervisors([]);
    }
    if (loading) {
        return (
            <div>
                <LoadingForAcademicAffair />
            </div>
        )
    }
    else {
        return (
            <div>{lastDate.length > 0 ? <CardContainer title={`Last date to Book a Meet Schedule with Supervisor is ${lastDate[0].LastDate.split("T")[0]}`}>
                <Grid container spacing={1}>
                    <Grid size={{ lg: 3, sm: 6, xs: 12, md: 4 }}>
                        <FormControl fullWidth>
                            <InputLabel id="discipline-selection" sx={{ color: 'grey' }}>Discipline</InputLabel>
                            {disciplines.length > 0 && <Select size="medium" fullWidth labelId="discipline-selection" name="discipline" value={selectedDiscipline} label="Discipline" onChange={(e) => { setSelectedDiscipline(e.target.value); setSpecialization(""); }}>
                                {disciplines.map((discipline, index) => {
                                    return <MenuItem key={index} value={discipline.Discipline}>{discipline.Discipline}</MenuItem>
                                })}
                            </Select>}
                        </FormControl>
                    </Grid>
                    <Grid size={{ lg: 0.3, sm: 0.3, xs: 12, md: 0.3 }} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>OR</Grid>
                    <Grid size={{ lg: 3, sm: 5.7, xs: 12, md: 3.7 }}>
                        <TextField slotProps={{ inputLabel: { sx: { color: 'grey' } } }} size="medium" label="Specialization" fullWidth name="specialization" value={specialization} onChange={(e) => { setSpecialization(e.target.value) }} />
                    </Grid>
                    <Grid size={{ lg: 3, sm: 6, xs: 12, md: 4 }}>
                        <Button variant="contained" fullWidth size="large" onClick={handleSearch}>Search</Button>
                    </Grid>
                    <Grid size={{ lg: 2.7, sm: 6, xs: 12, md: 4 }}>
                        <Button variant="contained" fullWidth size="large" onClick={clearSearchParameters}>Clear</Button>
                    </Grid>
                </Grid>
                <br />
                <Divider />
                <br />
                <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button onClick={() => { setOpenBookedSlotDialog(true); }} variant="outlined">View Booked Slots</Button>
                    <Button onClick={() => { setOpenForms(true); }} variant="outlined" endIcon={<IconDownload height={15} width={15} />}>Download Forms</Button>
                </Stack>
            </CardContainer> : <CardContainer><h3>Interface is Closed</h3><BookedSlot /></CardContainer>}
                <br />
                {searchLoad ? <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "100%",
                        height: "50vh",
                    }}
                >
                    <CircularProgress />
                </Box> :
                    <Grid container spacing={3}>
                        {supervisors.map((supervisor, index) => {
                            return <Grid key={index} size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
                                <SupervisorTile Supervisor={supervisor} openProfileDialog={setOpenProfileDialog} openBookSlotDialog={setOpenBookSlotDialog} handleSelectedSupervisor={setSelectedSupervisor} />
                            </Grid>
                        })}
                    </Grid>
                }
                <CustomWidthDialog icon={<IconUserStar width={30} />} open={openProfileDialog} maxWidth="lg" title="Supervisor Information Panel" children={selectedSupervisor && <SupervisorInfoPanel supervisor={selectedSupervisor} openBookSlotDialog={setOpenBookSlotDialog} handleSelectedSupervisor={setSelectedSupervisor} />} closeDialog={setOpenProfileDialog} />
                <CustomWidthDialog icon={<IconDeviceWatchSearch width={30} />} open={openBookSlotDialog} maxWidth="lg" title="Book Slot with Supervisor" children={selectedSupervisor && <BookSlot supervisor={selectedSupervisor} closeDialog={setOpenBookSlotDialog} />} closeDialog={setOpenBookSlotDialog} />
                <CustomWidthDialog icon={<IconDeviceWatchCheck width={30} />} open={openBookedSlotDialog} maxWidth="lg" title="Booked Slots Status" children={<BookedSlot />} closeDialog={setOpenBookedSlotDialog} />
                <CustomWidthDialog icon={<IconLink width={30} />} open={openForms} maxWidth="md" title="Form Links" closeDialog={setOpenForms}>
                    <Box>
                        <List>
                            <ListItem>
                                <Link href="https://ums.lpu.in/lpuums/Offline/Consentforms.pdf" target="_blank">
                                    Click here to Download Supervisor Consent Form
                                </Link>
                            </ListItem>
                            <ListItem>
                                <Link href="https://ums.lpu.in/lpuums/Offline/ChangeOfSupervisorForms.pdf" target="_blank">
                                    Click here to Download change of Supervisor Form
                                </Link>
                            </ListItem>
                            <ListItem>
                                <Link href="https://ums.lpu.in/lpuums/Offline/NewformofAddingofCoSupervisorInternal.pdf" target="_blank">
                                    Click here to Download CO-Supervisor (INTERNAL) Form
                                </Link>
                            </ListItem>
                            <ListItem>
                                <Link href="https://ums.lpu.in/lpuums/Offline/NewformofAddingofCoSupervisorExternal.pdf" target="_blank">
                                    Click here to Download CO-Supervisor (EXTERNAL) Form
                                </Link>
                            </ListItem>
                        </List>
                    </Box>
                </CustomWidthDialog>
            </div>
        )
    }
}
export default SupervisorSelection;