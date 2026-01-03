"use client"
import { Box, Button, Checkbox, Divider, FormControl, FormControlLabel, FormGroup, Grid, InputLabel, MenuItem, Radio, RadioGroup, Select, SelectChangeEvent, Switch, Typography } from "@mui/material";
import Notes from "../Templates/Notes";
import { useEffect, useState } from "react";
import { PublicationForPreThesis, ResearchObjectivePublication, SavedPublication } from "@/app/api/interfaces/academicaffair/prethesis/interfaces";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getPublications, getResearchObjectives, getSavedPublications, savePublication } from "@/app/actions/academicActions/Prethesis";
import TableForPublication from "./TableForPublication";
import { IconCircleCheck, IconHelp, IconPencil } from "@tabler/icons-react";
import CompletionPopUp from "../Templates/CompletionPopUp";
import ConfirmationDialog from "../Templates/ConfirmationDialog";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
interface Props{
  getActivities:() => void;
  finalSubmit:boolean
}
const Publications:React.FC<Props>=({finalSubmit,getActivities})=>{
    const [publications,setPublications]=useState<PublicationForPreThesis[]>([]);
    const [savedPublications,setSavedPublications]=useState<SavedPublication[]>([]);
    const [selectedPublication,setSelectedPublication]=useState<PublicationForPreThesis>({} as PublicationForPreThesis);
    const [radioButton, setRadioButton] = useState<string>('Research');
    const [switchForForm,setSwitchForForm]=useState<boolean>(false);
    const [researchObjectives,setResearchObjectives]=useState<ResearchObjectivePublication[]>([]);
    const [selectedObjectives, setSelectedObjectives] = useState<ResearchObjectivePublication[]>([]);
    const [isUpdate,setIsUpdate]=useState<boolean>(false);
    const [completionPopUp,setCompletionPopUp]=useState<boolean>(false);
    const [confirmaion,setConfirmation]=useState<boolean>(false);
    const [dialog,setDialog]=useState<boolean>(false);
    const { data: session } = useSession();
    const getPublicationsData=async()=>{
        const response = await getPublications();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setPublications(parsedData);
    }
    const getSavedPublicationsData=async()=>{
        const response = await getSavedPublications();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setSavedPublications(parsedData);
    }
      const getResearchObjectivesData=async()=>{
        const response = await getResearchObjectives();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setResearchObjectives(parsedData);
      }
    useEffect(()=>{
      getPublicationsData();
      getSavedPublicationsData();
      getResearchObjectivesData();
    },[]);
    useEffect(()=>{
      if(switchForForm && researchObjectives.length===0){
        getResearchObjectivesData();
      }
      else if(!switchForForm){
        setSelectedObjectives([]);
      }
    },[switchForForm]);
    
    const handleSave=()=>{
      const savePublicationData=async()=>{
      let xmlString:string="<NewDataSet>";
      for (let i = 0; i < selectedObjectives.length; i++) {
        xmlString+="<Table1><Id>"+selectedObjectives[i].id+"</Id></Table1>";
      }
      if(xmlString.length===12){
        xmlString="";
      }
      else{
      xmlString+="</NewDataSet>";}
      const formfields = {routeKey:"academic.SavePublicationDetailsForPrethesis",
                              method:"Post",
                              body:{LogId: selectedPublication.logId,
                                    Type: radioButton,
                                    IsThesisWork : switchForForm,
                                    Category: "Publication",
                                    XMLObjective: xmlString  },
                              isFormData:false,
                              isQueryString:false
                            };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await savePublication(Data);
      }
      savePublicationData();
      handlePopUp();
      handleClear();  
      getActivities();
    }
    const handleFormEdit=(data:SavedPublication)=>{
      setSwitchForForm(data.isThesisWork==="Yes"?true:false);
      if(data.objectiveId!==null){
      setSelectedObjectives(
        researchObjectives.filter((objective)=>{
          return data.objectiveId.includes(objective.id.toString())
        })
      );}
      setIsUpdate(true);
      setSelectedPublication(
        {
          logId:data.logId,
          title:data.logId+" :: "+data.paperTitle,
          paperTitle:data.paperTitle,
          nameofJournal:data.nameofJournal,
          sjrFactor:data.sjrFactor,
          impactFactor:data.impactFactor,
          content:data.content,
          indexedin:data.indexedin,
          role:data.role,
          publicationDate:data.publicationDate,
          year:data.year,
          issn:data.issn,
          volumeNo:data.volumeNo,
          pageNo:data.pageNo,
        }
      )
      setRadioButton(data.type);
    }
    const handleClear=()=>{
      setIsUpdate(false);
      setSelectedPublication({} as PublicationForPreThesis);
      setRadioButton("Research");
      setSwitchForForm(false);
      getPublicationsData();
      getSavedPublicationsData();
      setSelectedObjectives([]);
    }
    const handlePopUp=()=>{
      setCompletionPopUp(true);
      setTimeout(()=>{
        setCompletionPopUp(false);
      },1500);
    }
    const askSave=(decision:boolean)=>{
      if(decision){
        handleSave();
      }
      setConfirmation(false);
    }
    return(finalSubmit?
      <div>{savedPublications.length>0 && <div><Typography variant="h5">Saved Publications</Typography><br/><TableForPublication data={savedPublications} handleFormEdit={handleFormEdit} finalSubmit={finalSubmit}/></div>}</div>
    :<div>
      <Notes icon={<IconPencil/>} list={[
        "Dear Scholars,please use Log request IDs of your papers to fill the publication details.",
        "If you do not have log request ID for your any publication, plase contact your Supervisor for the same.",
        "In case you are not able to generate the log request Id through your supervisor, you are requested to contact the research coordinator of your school.",
        "Please select all visible publications."
      ]} listVariant="subtitle1"/>
<br/>
{!isUpdate && publications.length>0 && <div><FormControl fullWidth>
  <InputLabel id="publication-selection" sx={{color: 'grey'}}>Publications</InputLabel>
    <Select size="medium" labelId="publication-selection" name="Publications" value={selectedPublication.logId?JSON.stringify(selectedPublication):""} label="Publications" onChange={(e)=>{setSelectedPublication(JSON.parse(e.target.value))}}>
      {publications.map((publication,index)=>{
      return <MenuItem key={index} value={JSON.stringify(publication)}>{publication.title}</MenuItem>})}
    </Select></FormControl><br/></div>}
    <br/>
    
    {selectedPublication.logId && <Grid container spacing={2}>
      <Grid size={{xs:12,sm:12,md:12,lg:12}}>
        <Typography variant="h6" fontWeight="bold" component="span">Title of the Paper : </Typography>
        <Typography variant="subtitle1" color="text.secondary" component="span">
          {selectedPublication.paperTitle}
        </Typography>
      </Grid>
      <Grid size={{xs:12,sm:12,md:6,lg:6}}>
        <Typography variant="h6" fontWeight="bold" component="span">Name of the Journal : </Typography>
        <Typography variant="subtitle1" color="text.secondary" component="span">
          {selectedPublication.nameofJournal}
        </Typography>
      </Grid>
      <Grid size={{xs:12,sm:12,md:6,lg:6}}>
        <Typography variant="h6" fontWeight="bold" component="span">Volume & Issue Number : </Typography>
        <Typography variant="subtitle1" color="text.secondary" component="span">
          {selectedPublication.volumeNo}
        </Typography>
      </Grid>
      <Grid size={{xs:12,sm:12,md:6,lg:6}}>
        <Typography variant="h6" fontWeight="bold" component="span">Type of Paper : </Typography>
        <Typography variant="subtitle1" color="text.secondary" component="span">
          {selectedPublication.content}
        </Typography>
      </Grid>
      <Grid size={{xs:12,sm:12,md:6,lg:6}}>
        <Typography variant="h6" fontWeight="bold" component="span">Journal IndexedIn : </Typography>
        <Typography variant="subtitle1" color="text.secondary" component="span">
          {selectedPublication.indexedin}
        </Typography>
      </Grid>
      <Grid size={{xs:12,sm:12,md:6,lg:6}}>
        <Typography variant="h6" fontWeight="bold" component="span">Publication Date : </Typography>
        <Typography variant="subtitle1" color="text.secondary" component="span">
          {selectedPublication.publicationDate}
        </Typography>
      </Grid>
      <Grid size={{xs:12,sm:12,md:6,lg:6}}>
        <Typography variant="h6" fontWeight="bold" component="span">ISSN Number : </Typography>
        <Typography variant="subtitle1" color="text.secondary" component="span">
          {selectedPublication.issn}
        </Typography>
      </Grid>
      <Grid size={{xs:12,sm:12,md:12,lg:12}}>
        <Divider/>
      </Grid>
      <Grid size={{xs:12,sm:12,md:6,lg:6}} sx={{ display: 'flex', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight="bold" component="span">Select Type : </Typography>&nbsp;
        <RadioGroup row value={radioButton} onChange={(e)=>{setRadioButton(e.target.value)}}>
        <FormControlLabel value="Research" control={<Radio/>} label="Research"/>
        <FormControlLabel value="Review" control={<Radio/>} label="Review"/>
      </RadioGroup>
      <IconHelp onClick={()=>{setDialog(true)}}/>
      </Grid>
      <Grid size={{xs:12,sm:12,md:6,lg:6}} sx={{ display: 'flex', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight="bold" component="span">is this publication from your thesis work : </Typography>&nbsp;
        <Switch checked={switchForForm} onChange={()=>{setSwitchForForm(!switchForForm)}} color="primary"/>
      </Grid>
      {switchForForm && <h4>Select the Research Objectives that are covered through the publication</h4>}
      {switchForForm && (
        <FormGroup>
          {researchObjectives.map((objective, index) => (
            <FormControlLabel
              key={objective.id}
              control={
                <Checkbox
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedObjectives(prev => [...prev, objective]);
                    } else {
                      setSelectedObjectives(prev => 
                        prev.filter(text => text.objectives !== objective.objectives)
                      );
                    }
                  }}
                  checked={selectedObjectives.includes(objective)}
                />
              }
              label={objective.objectives}
            />
          ))}
        </FormGroup>
      )}
      {!isUpdate && <Grid size={{xs:12,sm:6,md:6,lg:6}}>
        <Button fullWidth size="large" variant="outlined" color="primary" disabled={(switchForForm && selectedObjectives.length===0)} onClick={()=>{setConfirmation(true)}}>Save</Button>
      </Grid>}
      {isUpdate && <Grid size={{xs:12,sm:6,md:6,lg:6}}>
        <Button fullWidth size="large" variant="outlined" color="primary" disabled={(switchForForm && selectedObjectives.length===0)} onClick={()=>{setConfirmation(true)}}>Update</Button>
      </Grid>}
      {isUpdate && <Grid size={{xs:12,sm:6,md:6,lg:6}}>
        <Button fullWidth size="large" variant="outlined" color="primary" onClick={handleClear}>Clear</Button>
      </Grid>}
    </Grid>}
    <br/>
    {savedPublications.length>0 && <div><Typography variant="h5">Saved Publications</Typography><br/><TableForPublication data={savedPublications} handleFormEdit={handleFormEdit} finalSubmit={finalSubmit}/></div>}
    <CompletionPopUp maxWidth={"sm"} open={completionPopUp}>
      <div><IconCircleCheck size={200} color='green'/></div>
    </CompletionPopUp>
    <ConfirmationDialog open={confirmaion} title="Confirmation" context="Do you want to Save Your Form?" decide={askSave}/>
    <CustomWidthDialog maxWidth={"lg"} open={dialog} title="Research Paper vs Review Paper" closeDialog={setDialog}>
      <Box sx={{ height: '100vh',width:'100vh' }}>
      <iframe
        src={`https://ums.lpu.in/lpuums/Offline/PhdPreThesis/DifferenceResearchandReviewPaper.pdf#view=FitH`}
        title="PDF Viewer"
        width="100%"
        height="100%"
        style={{ border: 'none' }}
      />
      </Box>
    </CustomWidthDialog>
    </div>
    )
}
export default Publications;