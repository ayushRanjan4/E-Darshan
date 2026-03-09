import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import api from '../services/api';

const TempleDetailPage = () => {
  const { id } = useParams();
  const [temple, setTemple] = useState(null);
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    api.get(`/temples/${id}`).then(res => setTemple(res.data)).catch(console.error);
    api.get(`/slots?temple=${id}`).then(res => setSlots(res.data)).catch(console.error);
  }, [id]);

  if (!temple) return <Typography>Loading...</Typography>;

  return (
    <Container sx={{ py: 8 }}>
      <Typography variant="h4" gutterBottom>
        {temple.name}
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        {temple.city}
      </Typography>
      <Typography paragraph>{temple.deity}</Typography>
      <Box mt={4}>
        <Typography variant="h5">Available Slots</Typography>
        <List>
          {slots.map(s => (
            <ListItem key={s._id} secondaryAction={<Button variant="contained">Book</Button>}>
              <ListItemText
                primary={`${new Date(s.startTime).toLocaleString()} - ${new Date(
                  s.endTime
                ).toLocaleString()}`}
                secondary={`Seats: ${s.availableSeats}/${s.capacity} | ${s.poojaType}`}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Container>
  );
};

export default TempleDetailPage;
