import React from "react";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { styled } from "@mui/material/styles";

// Optional: style customization (dark overlay, centered spinner)
const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.modal + 1, // ensure it overlays everything
  color: "#fff",
}));

type PageLoaderProps = {
  /** Controls whether the loader is visible */
  open: boolean;
};

const PageLoader: React.FC<PageLoaderProps> = ({ open }) => {
  return (
    <StyledBackdrop open={open}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <CircularProgress color="inherit" />
      </div>
    </StyledBackdrop>
  );
};

export default PageLoader;
