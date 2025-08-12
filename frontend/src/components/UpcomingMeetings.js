// src/components/UpcomingMeetings.js

import React, { useMemo } from 'react';
import styled, { keyframes } from 'styled-components';
import { format, parseISO, isToday, isTomorrow, startOfDay } from 'date-fns';
import { pl } from 'date-fns/locale';

// --- ANIMACJE ---
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// --- STYLED COMPONENTS ---

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  height: 100%;
`;

const MeetingsListTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${props => props.theme.colors.textPrimary};
  margin: 0;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

const DayGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const DayHeader = styled.h3`
  font-size: 1rem;
  font-weight: 500;
  color: ${props => props.theme.colors.textSecondary};
  text-transform: capitalize;
  margin: 0;
  padding-left: 0.5rem;
`;

// ZMIANA: Czysty, profesjonalny i ponadczasowy design karty
const MeetingItemWrapper = styled.div`
  display: flex;
  align-items: center;
  background-color: ${props => props.theme.colors.background};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 10px;
  padding: 1rem 1.5rem;
  
  transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  
  opacity: 0;
  animation: ${fadeInUp} 0.5s ease-out forwards;
  animation-delay: ${props => props.index * 0.07}s;

  &:hover {
    // Subtelne podświetlenie ramki na kolor główny
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }
`;

// NOWOŚĆ: Dedykowana kolumna na czas
const TimeColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 80px;
  text-align: center;
`;

const StartTime = styled.p`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${props => props.theme.colors.textPrimary};
  margin: 0;
`;

const EndTime = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
  margin-top: 0.25rem;
`;

// NOWOŚĆ: Subtelny separator
const VerticalSeparator = styled.div`
  width: 1px;
  align-self: stretch; // Rozciąga się na całą wysokość karty
  background-color: ${props => props.theme.colors.border};
  margin: -1rem 1.5rem; // Ujemny margines pionowy, by wypełnić padding
`;

const DetailsColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  overflow: hidden;
  flex-grow: 1;
`;

const MeetingTitle = styled.h4`
  font-size: 1.05rem;
  font-weight: 600;
  color: ${props => props.theme.colors.textPrimary};
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const MeetingOrganizer = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
`;

const NoMeetingsText = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  text-align: center;
  margin-top: 3rem;
  font-style: italic;
`;

// --- KOMPONENT ---

const UpcomingMeetings = ({ reservations, isLoading }) => {

  const groupedMeetings = useMemo(() => {
    const now = new Date();
    const upcoming = reservations.filter(res => new Date(res.endDateTime) > now);
    return upcoming.reduce((acc, meeting) => {
      const dayKey = format(parseISO(meeting.startDateTime), 'yyyy-MM-dd');
      if (!acc[dayKey]) acc[dayKey] = [];
      acc[dayKey].push(meeting);
      return acc;
    }, {});
  }, [reservations]);

  const formatDayHeader = (dateString) => {
    const date = startOfDay(parseISO(dateString));
    if (isToday(date)) return `Dzisiaj, ${format(date, 'd MMMM', { locale: pl })}`;
    if (isTomorrow(date)) return `Jutro, ${format(date, 'd MMMM', { locale: pl })}`;
    return format(date, 'EEEE, d MMMM', { locale: pl });
  };

  const dayKeys = Object.keys(groupedMeetings);
  let meetingIndex = 0;

  if (isLoading) {
    return <NoMeetingsText>Ładowanie spotkań...</NoMeetingsText>;
  }

  return (
    <Wrapper>
      <MeetingsListTitle>Nadchodzące spotkania</MeetingsListTitle>
      
      {dayKeys.length === 0 && !isLoading && (
        <NoMeetingsText>Brak zaplanowanych spotkań.</NoMeetingsText>
      )}

      {dayKeys.map(day => (
        <DayGroup key={day}>
          <DayHeader>{formatDayHeader(day)}</DayHeader>
          {groupedMeetings[day].map(meeting => (
            <MeetingItemWrapper key={meeting.id} index={meetingIndex++}>
              <TimeColumn>
                <StartTime>{format(parseISO(meeting.startDateTime), 'HH:mm')}</StartTime>
                <EndTime>do {format(parseISO(meeting.endDateTime), 'HH:mm')}</EndTime>
              </TimeColumn>
              <VerticalSeparator />
              <DetailsColumn>
                <MeetingTitle title={meeting.name}>{meeting.name}</MeetingTitle>
                <MeetingOrganizer>{meeting.organizer}</MeetingOrganizer>
              </DetailsColumn>
            </MeetingItemWrapper>
          ))}
        </DayGroup>
      ))}
    </Wrapper>
  );
};

export default UpcomingMeetings;