import React, { type FC } from "react";
import { Grid, TextField } from "@mui/material";
import { useField } from "formik";
import type { CommonDatePickerProps, CommonValidationDatePickerProps } from "../../Types";

export const CommonValidationDateSelector: FC<CommonValidationDatePickerProps> = ({ name, label, required, disabled, grid }) => {
  const [field, meta, helpers] = useField<string>({ name });

  const Input = (
    <TextField
      {...field}
      fullWidth
      size="small"
      type="date"
      label={label}
      required={required}
      disabled={disabled}
      slotProps={{ inputLabel: { shrink: true } }}
      error={meta.touched && Boolean(meta.error)}
      helperText={meta.touched && meta.error ? meta.error : ""}
      onChange={(e) => helpers.setValue(e.target.value)}
    />
  );

  return grid ? <Grid size={grid}>{Input}</Grid> : Input;
};

export const CommonDateSelector: FC<CommonDatePickerProps> = ({ label, value, onChange, required, disabled, grid }) => {
  const Input = (
    <TextField
      fullWidth
      size="small"
      type="date"
      label={label}
      value={value || ""}
      required={required}
      disabled={disabled}
      slotProps={{ inputLabel: { shrink: true } }}
      onChange={(e) => onChange?.(e.target.value)}
    />
  );

  return grid ? <Grid size={grid}>{Input}</Grid> : Input;
};
