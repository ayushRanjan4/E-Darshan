import React from 'react';
import { Container } from '@mui/material';
import Hero from '../components/Hero';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Container sx={{ py: 8, color: '#333' }}>
        {/* additional content can go here */}
      </Container>
    </>
  );
};

export default HomePage;
