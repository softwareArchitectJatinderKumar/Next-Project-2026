"use client"
import React, { useEffect, useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, TextField, Button, Typography, Card } from '@mui/material';

type RowData = {
  Id: number;
  Skill: string;
  remarks: string;
  column1: string;
  column2: string;
  column3: string;
  column4: string;
  column5: string;
};

interface SkillsTableProps {
    onSaveData: (updatedData: RowData[]) => void;
    skilldata: RowData[]; // Skills data passed from the parent
  }
  
  const SkillsTable = ({ skilldata, onSaveData }: SkillsTableProps) => {
//const SkillsTable = () => {
//console.log('Skills data passed from parent is',skilldata)
  const [editRowId, setEditRowId] = useState<number | null>(null);
//   const [data, setData] = useState<RowData[]>([
//     {
//       id: '1',
//       skill: 'Aerospace Engineering',
//       remarks: '',
//       column1: '',
//       column2: '',
//       column3: '',
//       column4: '',
//       column5: '',
//     },
//     {
//       id: '2',
//       skill: 'Automobile Engineering',
//       remarks: '',
//       column1: '',
//       column2: '',
//       column3: '',
//       column4: '',
//       column5: '',
//     },
//     // Add more rows as needed
//   ]);
  const [data, setData] = useState<RowData[]>([]);
 // setData(skilldata);


  useEffect(() => {
    setData(skilldata); // This causes an infinite loop, as it triggers re-render every time
  }, [skilldata]);
  
  // Handle Edit/Save toggle
  const handleEditClick = (rowId: number) => {
    if (editRowId === rowId) {
      // Save the data (could be saved to an API or local state, etc.)
      setEditRowId(null);
      onSaveData(data);
    } else {
      setEditRowId(rowId);
    }
  };


  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, // Allow both input and textarea
    columnId: keyof RowData,
    rowId: number
  ) => {
    const updatedData = data.map((row) => {
      if (row.Id === rowId) {
        return { ...row, [columnId]: e.target.value };
      }
      return row;
    });
 //   console.log('updated data is',updatedData);
    setData(updatedData);
   // console.log('Data is',data);
  };
  return (
     
    <Table>
      <TableHead style={{ position: 'sticky', top: 0, backgroundColor: "primary", zIndex: 1 }}>
        
        <TableRow>
          <TableCell><Typography variant="h6">ID</Typography></TableCell>
          <TableCell><Typography variant="h6">Skill</Typography></TableCell>
          <TableCell><Typography variant="h6">Remarks</Typography></TableCell>
          <TableCell><Typography variant="h6">Column 1</Typography></TableCell>
          <TableCell><Typography variant="h6">Column 2</Typography></TableCell>
          <TableCell><Typography variant="h6">Column 3</Typography></TableCell>
          <TableCell><Typography variant="h6">Column 4</Typography></TableCell>
          <TableCell><Typography variant="h6">Column 5</Typography></TableCell>
          <TableCell><Typography variant="h6">Actions</Typography></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.Id}>
            {Object.keys(row).map((key) => {
              if (key === 'Id') {
                return <TableCell key={key}>{row[key]}</TableCell>;
              }
              if (key === 'Skill') {
                return <TableCell key={key}>{row[key]}</TableCell>;
              }
              return (
                <TableCell key={key}>
                  {editRowId === row.Id ? (
                    <TextField
                      value={row[key as keyof RowData]}
                     onChange={(e) => handleInputChange(e, key as keyof RowData, row.Id)} 
                      variant="outlined"
                    />
                  ) : (
                    row[key as keyof RowData]
                  )}
                </TableCell>
              );
            })}
            <TableCell>
              <Button
                variant="contained"
                color="primary"
                onClick={() => handleEditClick(row.Id)}
              >
                {editRowId === row.Id ? 'Save' : 'Edit'}
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
   
  );
};

export default SkillsTable;
