import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ff9800', // saffron orange
    },
    secondary: {
      main: '#8e44ad', // purple
    },
    background: {
      default: '#fff8e1', // light cream
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h1: {
      fontFamily: 'Montserrat, sans-serif',
      fontWeight: 700,
    },
  },
});

export default theme;
