import React, { memo, forwardRef } from "react";
import { Box, Typography, Button } from "@mui/material";

type StationCardProps = {
  setStation: (station: { stationname: string; stationid: string }) => void;
  stationName: string;
  stationId: string;
  selected: boolean;
  disabled: boolean;
};

const StationCard = memo(
  forwardRef<HTMLDivElement, StationCardProps>(
    ({ setStation, stationName, stationId, selected, disabled }, ref) => {
      console.log("rendering");

      return (
        <Box
          ref={ref}
          sx={{
            width: "100%",
            display: "flex",
            gap: 2,
            alignItems: "center",
            justifyContent: "space-between",
            p: 1,
            pl: 1.5,
            bgcolor: selected ? "primary.light" : "secondary.light",
          }}
        >
         
            <Typography noWrap variant="body1" fontWeight="bold">
              {stationName}
            </Typography>
           
        
          {/* <Box>
            <Typography noWrap variant="body1" fontWeight="bold">
              {stationName}
            </Typography>
            <Typography variant="body2">{"ID - " + stationId}</Typography>
          </Box> */}

          <Button
            onClick={() =>
              setStation({ stationname: stationName, stationid: stationId })
            }
            disabled={disabled}
            color={selected ? "primary" : "secondary"}
            variant="contained"
          >
            {selected ? "Picked" : "Pick"}
          </Button>
        </Box>
      );
    }
  ),
  (prevProps, nextProps) => prevProps.selected === nextProps.selected
);

export default StationCard;
