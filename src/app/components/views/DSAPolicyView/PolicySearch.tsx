import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import PolicyList from './PolicyList';
import { Box } from '@mui/material';
import { grey } from '@mui/material/colors';
import { useTheme } from '@mui/material/styles';


function PolicySearch({ searchData, policyType }: { searchData: any, policyType: string }) {

  const [value, setValue] = React.useState();
  const theme = useTheme();

  const handleChange = (event: any) => {
    let selectedValue = searchData.find((option: any) => option.fileName === event.target.innerText || option.panelName === event.target.innerText);
    if (selectedValue) {
      setValue(selectedValue);
    }
  };
  return (
    <Box sx={{ p: 2, display: 'flex', flexDirection: "column", justifyContent: 'center', alignItems: 'center', width: { sm: '95%', xs: '100%' }, borderRadius: 2, bgcolor: theme.palette.background.paper, gap: 2 }}>
      <Autocomplete
        disablePortal
        onChange={(e) => handleChange(e)}
        options={searchData.map((option: any) => option.fileName !== null ? option.fileName : option.panelName)}
        sx={{ width: "100%", bgcolor: theme.palette.background.paper, borderRadius: 1 }}
        renderInput={(params) => <TextField
          {...params}
          label="Search Policy"
          sx={{
            "& .MuiOutlinedInput-root": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderWidth: 3, // Increase border width
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderWidth: 2,
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderWidth: 2,
              },
            },
          }}
        />}

      />
      {value && (
        <PolicyList searchTopic={value} policyType={policyType} />
      )}
    </Box>
  );
}
export default PolicySearch;