import {
  Button as MuiButton,
  type ButtonProps,
  IconButton as MuiIconButton,
  type IconButtonProps
} from '@mui/material';
import { clsx } from 'clsx';
import { forwardRef } from 'react';

const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const { children, className, sx, variant = 'contained', ...rest } = props;
  const DEFAULT_CLASSES = '';
  const mergedClass = clsx(DEFAULT_CLASSES, className);
  return (
    <MuiButton
      ref={ref}
      variant={variant}
      className={mergedClass}
      sx={{ textTransform: 'none', cursor: 'pointer', ...sx }}
      {...rest}
    >
      {children}
    </MuiButton>
  )
});

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>((props, ref) => {
  const { children, sx, ...rest } = props;
  return (
    <MuiIconButton
      ref={ref}
      sx={{ backgroundColor: 'transparent', ...sx }}
      {...rest}
    >
      {children}
    </MuiIconButton>
  )
});

export { Button, IconButton }