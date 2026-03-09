import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './styles/theme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import TempleListPage from './pages/TempleListPage';
import TempleDetailPage from './pages/TempleDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import BookingPage from './pages/BookingPage';
import PrivateRoute from './components/PrivateRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Navbar />
        <Box
          sx={{
            minHeight: 'calc(100vh - 128px)',
            backgroundImage: 'url(/images/temple-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            pt: 4,
          }}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/temples" element={<TempleListPage />} />
            <Route path="/temples/:id" element={<TempleDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <ProfilePage />
                </PrivateRoute>
              }
            />
            <Route path="/booking" element={<BookingPage />} />
          </Routes>
        </Box>
        <Footer />
        <ToastContainer position="top-right" />
      </Router>
    </ThemeProvider>
  );
}

export default App;
