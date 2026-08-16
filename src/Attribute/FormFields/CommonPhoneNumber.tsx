import React, { type FC } from "react";
import { Grid, TextField } from "@mui/material";
import { useField } from "formik";

interface CommonPhoneNumberProps {
  label?: string;
  value?: string;
  onChange?: (val: string) => void;
  required?: boolean;
  disabled?: boolean;
  grid?: any;
}

interface CommonValidationPhoneNumberProps extends CommonPhoneNumberProps {
  name: string;
}

export const CommonValidationPhoneNumber: FC<CommonValidationPhoneNumberProps> = ({ name, label = "Phone Number", required, disabled, grid }) => {
  const [field, meta, helpers] = useField<string>({ name });

  const Input = (
    <TextField
      {...field}
      fullWidth
      size="small"
      type="tel"
      label={label}
      required={required}
      disabled={disabled}
      placeholder="+91 9876543210"
      error={meta.touched && Boolean(meta.error)}
      helperText={meta.touched && meta.error ? meta.error : ""}
      onChange={(e) => helpers.setValue(e.target.value)}
    />
  );

  return grid ? <Grid size={grid}>{Input}</Grid> : Input;
};

export const CommonPhoneNumber: FC<CommonPhoneNumberProps> = ({ label = "Phone Number", value, onChange, required, disabled, grid }) => {
  const Input = (
    <TextField
      fullWidth
      size="small"
      type="tel"
      label={label}
      value={value || ""}
      required={required}
      disabled={disabled}
      placeholder="+91 9876543210"
      onChange={(e) => onChange?.(e.target.value)}
    />
  );

  return grid ? <Grid size={grid}>{Input}</Grid> : Input;
};
