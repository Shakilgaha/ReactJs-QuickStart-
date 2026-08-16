import React, { type FC } from "react";
import { FormControl, FormLabel, Grid, TextField } from "@mui/material";
import { useField } from "formik";

interface CommonQuillInputProps {
  label?: string;
  value?: string;
  onChange?: (val: string) => void;
  required?: boolean;
  disabled?: boolean;
  grid?: any;
  placeholder?: string;
  rows?: number;
}

interface CommonValidationQuillInputProps extends CommonQuillInputProps {
  name: string;
}

export const CommonValidationQuillInput: FC<CommonValidationQuillInputProps> = ({ name, label, required, disabled, grid, placeholder, rows = 4 }) => {
  const [field, meta, helpers] = useField<string>({ name });

  const Input = (
    <FormControl fullWidth error={meta.touched && Boolean(meta.error)}>
      {label && <FormLabel required={required}>{label}</FormLabel>}
      <TextField
        {...field}
        fullWidth
        multiline
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        error={meta.touched && Boolean(meta.error)}
        helperText={meta.touched && meta.error ? meta.error : ""}
        onChange={(e) => helpers.setValue(e.target.value)}
      />
    </FormControl>
  );

  return grid ? <Grid size={grid}>{Input}</Grid> : Input;
};

export const CommonQuillInput: FC<CommonQuillInputProps> = ({ label, value, onChange, required, disabled, grid, placeholder, rows = 4 }) => {
  const Input = (
    <FormControl fullWidth>
      {label && <FormLabel required={required}>{label}</FormLabel>}
      <TextField
        fullWidth
        multiline
        rows={rows}
        value={value || ""}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </FormControl>
  );

  return grid ? <Grid size={grid}>{Input}</Grid> : Input;
};
