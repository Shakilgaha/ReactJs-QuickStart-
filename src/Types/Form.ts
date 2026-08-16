import type { ReactNode } from 'react';

export interface SelectOptionType {
  label: string;
  value: any;
  default?: boolean;
  disabled?: boolean;
  [key: string]: any;
}

export interface CommonButtonProps {
  children?: ReactNode;
  loading?: boolean;
  loadingPosition?: 'start' | 'end';
  disabled?: boolean;
  sx?: any;
  title?: string;
  grid?: any;
  size?: 'small' | 'medium' | 'large';
  variant?: 'text' | 'outlined' | 'contained';
  color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: any) => void;
  fullWidth?: boolean;
  [key: string]: any;
}

export interface CommonTextFieldProps {
  maxDigits?: number;
  label?: string;
  value?: any;
  onChange?: (value: any) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  validating?: boolean;
  clearable?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  showPasswordToggle?: boolean;
  isFormLabel?: boolean;
  disabled?: boolean;
  grid?: any;
  isCurrency?: boolean;
  onCurrencyLog?: (type: string) => void;
  currencyDisabled?: boolean;
  helperText?: ReactNode;
  [key: string]: any;
}

export interface CommonValidationTextFieldProps extends CommonTextFieldProps {
  name: string;
}

export interface CommonSelectProps {
  label?: string;
  options?: SelectOptionType[];
  value?: any[];
  onChange?: (value: any[]) => void;
  multiple?: boolean;
  limitTags?: number;
  size?: 'small' | 'medium';
  grid?: any;
  disabled?: boolean;
  readOnly?: boolean;
  isLoading?: boolean;
  placeholder?: string;
  searchKeys?: string[];
  [key: string]: any;
}

export interface CommonValidationSelectProps extends Omit<CommonSelectProps, 'onChange' | 'value'> {
  name: string;
  syncFieldName?: string;
  onChange?: (value: any[]) => void;
}

export interface CommonValidationCreatableSelectProps {
  name: string;
  label?: string;
  options?: string[];
  required?: boolean;
  disabled?: boolean;
  grid?: any;
}

export interface CommonSwitchProps {
  switchPlacement?: 'start' | 'between';
  name?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  isFormLabel?: boolean;
  grid?: any;
  value?: boolean;
  onChange?: (checked: boolean) => void;
}

export interface CommonValidationSwitchProps extends Omit<CommonSwitchProps, 'value' | 'onChange'> {
  name: string;
  syncFieldName?: string;
}

export interface CommonCheckboxProps {
  checkboxPlacement?: 'start' | 'between';
  name?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  isFormLabel?: boolean;
  grid?: any;
  value?: boolean;
  onChange?: (checked: boolean) => void;
}

export interface CommonValidationCheckboxProps extends Omit<CommonCheckboxProps, 'value' | 'onChange'> {
  name: string;
  syncFieldName?: string;
}

export interface CommonRadioProps {
  label?: string;
  value?: string;
  options?: SelectOptionType[];
  onChange?: (value: string) => void;
  row?: boolean;
  disabled?: boolean;
  grid?: any;
}

export interface CommonValidationRadioProps extends Omit<CommonRadioProps, 'onChange'> {
  name: string;
  required?: boolean;
}

export interface CommonDatePickerProps {
  label?: string;
  value?: string;
  onChange?: (val: string) => void;
  required?: boolean;
  disabled?: boolean;
  grid?: any;
}

export interface CommonValidationDatePickerProps extends CommonDatePickerProps {
  name: string;
}
