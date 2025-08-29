"use client"

import Chip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";
import type { ChipProps } from "@mui/material/Chip";

const OutlinedChip = styled(Chip)(({ theme }) => ({
  border: "1.5px solid rgba(168, 0, 99, 0.7)",
  color: "#e75480", 
  fontWeight: 500,
  borderRadius: "0.5rem",
  padding: "0 8px",
  fontSize: "1rem",
  letterSpacing: "0.01em",
}));

export default function ProjectChip(props: ChipProps) {
  return <OutlinedChip variant="outlined" {...props} />;
}
