// src/components/ReservationForm.js

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';

// Używamy DOKŁADNIE tych samych stylów bazowych co w panelu spotkań
const CardBase = styled(motion.div)`
  background: #1F2937;
  border-radius: 12px;
  border: 1px solid #374151;
  padding: 1.5rem;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const CardTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #E5E7EB;
  flex-shrink: 0;
`;

// Formularz nie potrzebuje przewijania, więc używamy prostszego kontenera
const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Label = styled.label`
  font-size: 0.9rem;
  color: #9CA3AF;
  margin-bottom: -0.5rem;
`;

const Input = styled.input`
  background: #374151;
  border: 1px solid #4B5563;
  border-radius: 8px;
  padding: 0.75rem;
  color: #F9FAFB;
  font-size: 1rem;
  outline: none;
  &:focus {
    border-color: #60A5FA;
  }
`;

const Button = styled.button`
  background: #4B5563;
  color: #F9FAFB;
  border: none;
  border-radius: 8px;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 1rem;

  &:hover {
    background: #6B7280;
  }
`;

const ReservationForm = ({ onReservationAdded }) => {
  const [name, setName] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !start || !end) {
      alert('Wypełnij wszystkie pola!');
      return;
    }

    const newReservation = {
      id: uuidv4(),
      name,
      startDateTime: new Date(start).toISOString(),
      endDateTime: new Date(end).toISOString(),
    };

    onReservationAdded(newReservation);
    setName('');
    setStart('');
    setEnd('');
  };

  return (
    <CardBase>
      <CardTitle>Zarezerwuj salę</CardTitle>
      <Form onSubmit={handleSubmit}>
        <Label htmlFor="name">Nazwa spotkania</Label>
        <Input id="name" type="text" value={name} onChange={e => setName(e.target.value)} />

        <Label htmlFor="start">Początek</Label>
        <Input id="start" type="datetime-local" value={start} onChange={e => setStart(e.target.value)} />

        <Label htmlFor="end">Koniec</Label>
        <Input id="end" type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} />

        <Button type="submit">Rezerwuj</Button>
      </Form>
    </CardBase>
  );
};

export default ReservationForm;