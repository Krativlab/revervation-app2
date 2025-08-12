// src/components/StatusView.js
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const StatusWrapper = styled(motion.div)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  text-align: center;
`;

const StatusHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const StatusIndicator = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: ${({ status }) => (status === 'ZAJĘTA' ? '#EF4444' : '#10B981')};
  box-shadow: 0 0 10px ${({ status }) => (status === 'ZAJĘTA' ? '#EF4444' : '#10B981')};
`;

const StatusText = styled.h1`
  font-size: 5rem;
  font-weight: 900;
  text-transform: uppercase;
  color: #F9FAFB; // Jaśniejszy dla lepszego kontrastu
`;

const MeetingInfo = styled.p`
  margin-top: 1rem;
  font-size: 1.2rem;
  color: #9CA3AF;
`;

const StatusView = ({ status, currentMeeting }) => {
  return (
    <StatusWrapper
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <p style={{ fontSize: '1.5rem', color: '#6B7280', marginBottom: '1rem' }}>STATUS SALI</p>
      <StatusHeader>
        <StatusIndicator status={status} />
        <StatusText>{status}</StatusText>
      </StatusHeader>
      {currentMeeting && (
        <MeetingInfo>
          Trwa: {currentMeeting.name} (do {new Date(currentMeeting.endDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
        </MeetingInfo>
      )}
    </StatusWrapper>
  );
};

export default StatusView;