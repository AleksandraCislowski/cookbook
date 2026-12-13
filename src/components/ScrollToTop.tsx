'use client';

import ArrowUpwardRounded from '@mui/icons-material/ArrowUpwardRounded';
import { Fab, Zoom, useMediaQuery, useScrollTrigger } from '@mui/material';

export function ScrollToTop() {
  const visible = useScrollTrigger({ threshold: 480, disableHysteresis: true });
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <Zoom in={visible} timeout={reducedMotion ? 0 : 180} unmountOnExit>
      <Fab
        className='no-print'
        color='primary'
        aria-label='Wróć na górę strony'
        title='Wróć na górę strony'
        onClick={() =>
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
        }
        sx={{
          position: 'fixed',
          right: { xs: 'calc(16px + env(safe-area-inset-right))', md: 32 },
          bottom: { xs: 'calc(16px + env(safe-area-inset-bottom))', md: 32 },
          width: { xs: 48, md: 56 },
          height: { xs: 48, md: 56 },
          boxShadow: '0 4px 16px rgba(23, 63, 117, 0.24)',
          '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.dark', outlineOffset: 3 },
        }}
      >
        <ArrowUpwardRounded />
      </Fab>
    </Zoom>
  );
}
