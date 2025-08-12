// src/components/RoomStatus.js

import React from 'react';
import styled, { keyframes } from 'styled-components';

const pulseGreen = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
`;

const StatusWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  text-align: center;
`;

const StatusTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #E5E7EB;
  margin-bottom: 2rem;
`;

const StatusIndicator = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1.5rem;
  color: #fff;
  font-size: 2.5rem;
  font-weight: bold;
  background-color: ${props => (props.isOccupied ? '#DC2626' : '#22C55E')};
  border: 5px solid ${props => (props.isOccupied ? '#F87171' : '#4ADE80')};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  animation: ${props => !props.isOccupied && pulseGreen} 2s infinite;
`;

const StatusInfo = styled.p`
  font-size: 1.1rem;
  color: #D1D5DB;
  line-height: 1.6;
`;

const Strong = styled.strong`
    color: #F9FAFB;
    font-weight: 600;
`;

const RoomStatus = ({ reservations }) => {
  const now = new Date();
  const currentMeeting = reservations.find(res => {
    const start = new Date(res.startDateTime);
    const end = new Date(res.endDateTime);
    return now >= start && now < end;
  });

  const isOccupied = !!currentMeeting;

  return (
    <StatusWrapper>
      <StatusTitle>Status Sali</StatusTitle>
      <StatusIndicator isOccupied={isOccupied}>
        {isOccupied ? 'Zajęta' : 'Wolna'}
      </StatusIndicator>
      {isOccupied ? (
        <StatusInfo>
          Trwa spotkanie: <Strong>"{currentMeeting.name}"</Strong><br />
          Zakończenie o <Strong>{new Date(currentMeeting.endDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Strong>
        </StatusInfo>
      ) : (
        <StatusInfo>
          Sala jest dostępna do następnej<br/> zaplanowanej rezerwacji.
        </StatusInfo>
      )}
    </StatusWrapper>
  );
};

export default RoomStatus;