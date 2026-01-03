'use client'
import React,{ useState,useRef,useEffect } from "react";
import { Fab,Tooltip,InputAdornment,LinearProgress,Typography,Stack,Grid } from '@mui/material';
import { IconUserPlus,IconPencilX } from '@tabler/icons-react';
import StudentTile from "../Templates/StudentTile";
import { Student } from "@/app/api/interfaces/academicaffair/capstone/interfaces";
import Button from '@mui/material/Button';
import PopOver from "../../Templates/PopOver";
import TextField from '@mui/material/TextField';
import Zoom from '@mui/material/Zoom';
import * as Yup from 'yup';
interface CourseProps {course:string;min:number;max:number}
const AddStudent: React.FC<CourseProps> = ({ course,min,max }) => {
    const errorRef = useRef(null);
    const [pop,setPop]=useState(false);
    const [studentReg,setStudentReg]=useState<string>("");
    const [addedStudents,setAddedStudents]=useState<Student[]>([]);
    const [errorMessage, setErrorMessage] = useState<string>('');
    const studentRegValidationSchema = Yup.object({
      studentReg: Yup.string()
        .required('Registration number is required')
        .length(8, 'Registration number must be exactly 8 digits')
        .matches(/^\d{8}$/, 'Registration number must be all digits')
        ,
    });
    const addStudent=()=>{
        if(addedStudents.some(anyStudent => anyStudent.regno === studentReg)){setPop(true);
          setErrorMessage("Same Registeration number can't be added twice");
            setTimeout(()=>{setPop(false);},1500);return ;}
            studentRegValidationSchema
            .validate({ studentReg })
            .then(() => {       
            setAddedStudents((prevStudents) => [...prevStudents, {name:"Default Name Default Name Defaultname Default",regno:studentReg}]);})
            .catch((err) => {setErrorMessage(err.errors[0]);
            setPop(true);
            setTimeout(()=>{setPop(false);},1500);});
    }
    const removeStudent = (regno: string) => {
        setAddedStudents(prevStudents => prevStudents.filter(student => student.regno !== regno));
      };
    const generateGroup=()=>{
      //upon API integration
    }
    useEffect(()=>{setStudentReg("");},[addedStudents]);
return(
  <div style={{margin:"5px"}}>
  <Grid container spacing={3}>
  {addedStudents.map((student)=>{return <Grid key={student.regno} size={{ xs: 12, sm: 6, lg: 4, md: 6 }}>
  <StudentTile student={student} removeStudent={removeStudent}/></Grid>})}
  <Grid size={{ xs: 12, sm: 6, lg: 4, md: 6 }}>
  {addedStudents.length<max?<Stack direction="row" spacing={1}>
  <TextField sx={{'& .MuiOutlinedInput-root':{borderRadius: '10px'}}} fullWidth size="medium" label={"Add member ("+addedStudents.length+"/"+max+")"} variant="outlined" value={studentReg} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{setStudentReg(e.target.value)}}/>
  <Tooltip ref={errorRef}  title="Add" arrow slots={{ transition: Zoom }}>
  <Button sx={{ borderRadius:'10px'}} variant="contained" size="medium" onClick={addStudent}><IconUserPlus width={20}/></Button></Tooltip></Stack>:null}
{addedStudents.length>=min?<div><br/>
  <Button sx={{ borderRadius:'10px'}} fullWidth size="large" variant="text" color="primary" onClick={generateGroup}>Create Group</Button></div>:null}
  </Grid>
  </Grid>
    <br/>
  <LinearProgress variant="determinate" value={addedStudents.length/max*100} color="primary"/>
{pop && errorRef.current?<PopOver icon={<IconPencilX width={20}/>} anchor={errorRef.current} title={"Wrong Entry"} message={errorMessage}/>:null}
</div>)
}
export default AddStudent;
{/* <TextField fullWidth size="medium" label={"Add member ("+addedStudents.length+"/"+max+")"} variant="outlined" value={studentReg} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{setStudentReg(e.target.value)}}
      slotProps={{
        input: {endAdornment: (
            <InputAdornment position="end">
              <Tooltip ref={errorRef}  title="Add" onClick={addStudent} arrow slots={{ transition: Zoom }}>
              <Fab size="small" color="primary">
              <IconPlus width={20} />
              </Fab>
              </Tooltip>
            </InputAdornment>
          ),
        }, 
      }}
    /> */}