import type { ReactNode } from 'react';
import { Box } from '@mui/material';

type PageHeadingProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function PageHeading({ title, description, action }: PageHeadingProps) {
  return (
    <Box className="page-heading">
      <Box>
        <h1 className="page-heading__title">{title}</h1>
        <p className="page-heading__description">{description}</p>
      </Box>
      {action}
    </Box>
  );
}
