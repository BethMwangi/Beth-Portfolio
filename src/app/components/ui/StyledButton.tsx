"use client"

import Button, { ButtonProps } from "@mui/material/Button";
import { forwardRef } from "react";
import { styled } from "@mui/material/styles";

interface StyledButtonProps extends ButtonProps {
  download?: boolean;
  href?: string;
  colorVariant?: "primary" | "secondary"; // based on screenshot
}
const PrimaryButton = styled(Button)(({ theme }) => ({
  color: "#fff",
  backgroundColor: "#a80063",
  borderRadius: "0.5rem",
  textTransform: "none",
  fontWeight: 600,
  "&:hover": {
    backgroundColor: "#8e0054",
  },
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
  color: "#1f2937",
  backgroundColor: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: "0.5rem",
  textTransform: "none",
  fontWeight: 500,
  boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  "&:hover": {
    backgroundColor: "#f9fafb",
  },
}));

const StyledButton = forwardRef<HTMLButtonElement, StyledButtonProps>(
  ({ children, href, download, colorVariant = "primary", sx, ...rest }, ref) => {
    const isLink = Boolean(href);
    const ButtonComponent = colorVariant === "secondary" ? SecondaryButton : PrimaryButton;

    return (
      <ButtonComponent
        ref={ref as React.Ref<HTMLButtonElement>}
        component={isLink ? "a" : "button"}
        href={href}
        sx={sx}
        {...(isLink && download ? { download } : {})}
        {...rest}
      >
        {children}
      </ButtonComponent>
    );
  }
);

StyledButton.displayName = "StyledButton";

export default StyledButton;
