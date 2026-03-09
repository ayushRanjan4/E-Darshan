import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, TextField, Button } from '@mui/material';
import api from '../services/api';
import { toast } from 'react-toastify';

const ProfilePage = () => {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    api.get('/users/profile').then(res => setProfile(res.data)).catch(console.error);
  }, []);

  const handleChange = e => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const save = async () => {
    try {
      await api.put('/users/profile', profile);
      toast.success('Profile updated');
    } catch (err) {
      toast.error('Update failed');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Typography variant="h4" gutterBottom>
        My Profile
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Name"
          name="name"
          value={profile.name || ''}
          onChange={handleChange}
        />
        <TextField
          label="Email"
          name="email"
          value={profile.email || ''}
          onChange={handleChange}
        />
        <TextField
          label="Phone"
          name="phone"
          value={profile.phone || ''}
          onChange={handleChange}
        />
        <TextField
          label="Address"
          name="address"
          value={profile.address || ''}
          onChange={handleChange}
        />
        <Button variant="contained" onClick={save}>
          Save
        </Button>
      </Box>
    </Container>
  );
};

export default ProfilePage;
