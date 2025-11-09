import React from "react";
import { Button, ButtonProps as MuiButtonProps } from "@mui/material";
import clsx from "clsx";

export type AppButtonProps = MuiButtonProps & {
  className?: string;
};

const DEFAULT_CLASSES = "";
const DEFAULT_VARIANT = "contained";

const AppButton = React.forwardRef<HTMLButtonElement, AppButtonProps>((props, ref) => {
  const { className, variant = DEFAULT_VARIANT, children, ...rest } = props;

  const mergedClass = clsx(DEFAULT_CLASSES, className);

  return (
    <Button ref={ref} className={mergedClass} variant={variant} {...rest}>
      {children}
    </Button>
  );
});

export default AppButton;
