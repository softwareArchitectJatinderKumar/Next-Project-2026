import BlankCard from '@/app/components/shared/BlankCard';
import { TabPanel } from '@mui/lab';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Stack } from '@mui/system';
import { IconMapPin, IconPercentage } from '@tabler/icons-react';
import { useState } from 'react';
 

const followerCard = [
  {
    title1: 'Autumn Term(1st August to 31st December)   Initial Cost:',
    share1:'Nil',
    title2:'LPU Revenue Share:',
    share2:'30'
    
  },
  {
    title1: 'Autumn Term(1st August to 31st December)Initial Cost:',
    share1:'Nil',
    title2:'LPU Revenue Share:',
    share2:'30'
  },
  {
    title1: 'Autumn Term(1st August to 31st December)Initial Cost:',
    share1:'Nil',
    title2:'LPU Revenue Share:',
    share2:'30'
  },
  {
    title1: 'Autumn Term(1st August to 31st December)Initial Cost:',
    share1:'Nil',
    title2:'LPU Revenue Share:',
    share2:'30'
  },
  {
    title1: 'Autumn Term(1st August to 31st December)Initial Cost:',
    share1:'Nil',
    title2:'LPU Revenue Share:',
    share2:'30'
  },
];

const ModeOfAggrements = () => {
    const [selectedCards, setSelectedCards] = useState<Set<number>>(new Set());
    const handleCardSelection = (index: number) => {
        setSelectedCards((prevSelected) => {
          const newSelected = new Set(prevSelected);
          if (newSelected.has(index)) {
            newSelected.delete(index); // Deselect the card
          } else {
            newSelected.add(index); // Select the card
          }
          
          return newSelected;
        });
      };
    
  return (
    (<Grid container spacing={3}>
      {followerCard.map((card, index) => (
        <Grid
          key={index}
          size={{
            xs: 12,
            sm: 4
          }}>
          <BlankCard >
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <Stack direction="row" spacing={10}>
                  {/* <Avatar src={card.avatar} alt={card.avatar} /> */}
                  <Box>
                    <Typography variant="h6">{card.title1}</Typography>
                    
                    <Typography
                      variant="subtitle1"
                      color="textSecondary"
                      display="flex"
                      alignItems="center"
                      gap="3px"
                    >
                   {card.share1}   <IconPercentage width={18} /> 
                    </Typography>
                    </Box>
                    <Box>
                    <Typography variant="h6">{card.title2}</Typography>
                    <Typography
                      variant="subtitle1"
                      color="textSecondary"
                      display="flex"
                      alignItems="center"
                      gap="3px"
                    >
                     {card.share2}  <IconPercentage width={18} />
                    </Typography>
                  </Box>
                </Stack>
                <Checkbox
                    checked={selectedCards.has(index)}
                    onChange={() => handleCardSelection(index)} // Toggle selection
                  />
                {/* <Button variant="contained" color="primary">
                  Follow
                </Button> */}
                //File upload Control
              </Stack>

            </CardContent>
          </BlankCard>
          
        </Grid>
      ))}
    </Grid>)
  );
};

export default ModeOfAggrements;
