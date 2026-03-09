import React, { useEffect, useState } from 'react';
import { Container, Grid, Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import api from '../services/api';
import { Link } from 'react-router-dom';

const TempleListPage = () => {
  const [temples, setTemples] = useState([]);

  useEffect(() => {
    api.get('/temples').then(res => setTemples(res.data)).catch(console.error);
  }, []);

  return (
    <Container sx={{ py: 8 }}>
      <Grid container spacing={4}>
        {temples.map(t => (
          <Grid item key={t._id} xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                image={t.image || '/images/temple-placeholder.jpg'}
                alt={t.name}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="h2">
                  {t.name}
                </Typography>
                <Typography>{t.city}</Typography>
              </CardContent>
              <Button component={Link} to={`/temples/${t._id}`}>
                View
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default TempleListPage;
