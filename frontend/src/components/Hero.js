import React from 'react';
import { Box, Typography, Button } from '@mui/material';

const Hero = () => {
  return (
    <Box
      sx={{
        height: '60vh',
        backgroundImage: 'url(/images/hero-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fff',
        textAlign: 'center',
        px: 3,
      }}
    >
      <Typography variant="h2" sx={{ textShadow: '2px 2px 4px rgba(0,0,0,0.6)' }}>
        Experience Divine Darshan
      </Typography>
      <Typography variant="h6" sx={{ mt: 2, maxWidth: 600 }}>
        Book your temple visit and make offerings from the comfort of your home.
      </Typography>
      <Button variant="contained" color="secondary" sx={{ mt: 4 }} href="/temples">
        Explore Temples
      </Button>
    </Box>
  );
};

export default Hero;