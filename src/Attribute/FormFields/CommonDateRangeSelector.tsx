import React, { type FC } from "react";
import { Box, Grid, TextField } from "@mui/material";

interface CommonDateRangeSelectorProps {
  startDate?: string;
  endDate?: string;
  onStartDateChange?: (date: string) => void;
  onEndDateChange?: (date: string) => void;
  grid?: any;
  disabled?: boolean;
}

export const CommonDateRangeSelector: FC<CommonDateRangeSelectorProps> = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  grid,
  disabled,
}) => {
  const Component = (
    <Box display="flex" gap={2} alignItems="center">
      <TextField
        fullWidth
        size="small"
        type="date"
        label="Start Date"
        value={startDate || ""}
        disabled={disabled}
        slotProps={{ inputLabel: { shrink: true } }}
        onChange={(e) => onStartDateChange?.(e.target.value)}
      />
      <TextField
        fullWidth
        size="small"
        type="date"
        label="End Date"
        value={endDate || ""}
        disabled={disabled}
        slotProps={{ inputLabel: { shrink: true } }}
        onChange={(e) => onEndDateChange?.(e.target.value)}
      />
    </Box>
  );

  return grid ? <Grid size={grid}>{Component}</Grid> : Component;
};
