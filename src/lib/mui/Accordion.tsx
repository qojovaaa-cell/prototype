import {
  Accordion as MuiAccordion,
  type AccordionProps,
  AccordionSummary as MuiAccordionSummary,
  type AccordionSummaryProps,
  AccordionDetails as MuiAccordionDetails,
  type AccordionDetailsProps
} from '@mui/material';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';

const Accordion = (props: AccordionProps) => {
  const { children, sx, className, ...rest } = props;
  const DEFAULT_CLASSES = 'w-full';
  const mergedClass = clsx(DEFAULT_CLASSES, className);
  return (
    <MuiAccordion
      className={mergedClass}
      sx={{
        backgroundColor: 'transparent',
        border: 'none',
        boxShadow: 'none',
        color: '#ffffff',
        fontSize: '0.775rem',
        '&:before': {
          display: 'none',
        },
        '& .MuiAccordionSummary-root': {
          backgroundColor: 'transparent',
          color: '#ffffff',
          minHeight: '48px',
          height: 'auto',
          padding: '0',
          '&:hover': {
            backgroundColor: 'rgba(14, 74, 171, 0.1)',
          },
          '&.Mui-expanded': {
            minHeight: '48px',
          },
        },
        '& .MuiAccordionSummary-expandIconWrapper': {
          color: '#ffffff',
          position: 'absolute',
          right: '16px',
          transition: 'transform 0.3s ease',
          '&.Mui-expanded': {
            transform: 'rotate(180deg)', // Rotate chevron when expanded
          },
        },
        '& .MuiAccordionDetails-root': {
          backgroundColor: 'rgba(101, 23, 23, 0.05)',
          color: '#ffffff',
          padding: '0',
          borderTop: 'none',
        },
        '& .MuiMenuItem-root': {
          fontSize: '0.775rem',
          color: '#ffffff',
          '&:hover': {
            backgroundColor: 'rgba(14, 74, 171, 0.1)',
          },
          overflow: 'hidden',
          whiteSpace: 'wrap',
        },
        '& .MuiBox-root': {
          paddingLeft: '5px',
          paddingRight: '5px',
          maxWidth: '100%',
        },
        ...sx
      }}
      {...rest}
    >
      {children}
    </MuiAccordion>
  )
}

const AccordionSummary = ({ children, ...props }: AccordionSummaryProps) => {
  return (
    <MuiAccordionSummary
      expandIcon={<ChevronDown size={16} />}
      {...props}
    >
      {children}
    </MuiAccordionSummary>
  )
}

const AccordionDetails = ({ children, ...props }: AccordionDetailsProps) => {
  return (
    <MuiAccordionDetails
      {...props}
      sx={{

        ...props.sx
      }}
    >
      {children}
    </MuiAccordionDetails>
  )
}

export { Accordion, AccordionSummary, AccordionDetails }