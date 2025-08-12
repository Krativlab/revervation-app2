// src/App.js

import React, { useState, useEffect, useCallback } from 'react';
// NOWOŚĆ: Importujemy ThemeProvider do zarządzania motywem kolorystycznym
import styled, { keyframes, ThemeProvider } from 'styled-components';
import { format } from 'date-fns';
import UpcomingMeetings from './components/UpcomingMeetings';

// NOWOŚĆ: Definicja motywu kolorystycznego. Tutaj możesz łatwo zmienić kolory firmowe!
const theme = {
  colors: {
    background: '#111827',
    backgroundSecondary: '#1F2937',
    border: '#374151',
    textPrimary: '#F9FAFB',
    textSecondary: '#9CA3AF',
    statusFree: '#4ADE80',      // Zielony
    statusBusy: '#F87171',      // Czerwony
    statusUpcoming: '#FBBF24', // Pomarańczowy/Żółty
  }
};

// --- STYLED COMPONENTS (ZMIANY WPROWADZAJĄCE MOTYW) ---

const AppWrapper = styled.div`
  height: 100vh;
  background-color: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.textPrimary};
  display: flex;
  flex-direction: column;
  font-family: 'Inter', sans-serif;
`;

const Header = styled.header`
  padding: 1rem 2rem;
  border-bottom: 1px solid ${props => props.theme.colors.border};
  flex-shrink: 0;
  background-color: ${props => props.theme.colors.backgroundSecondary};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const HeaderLeft = styled.div``; // Kontener na tytuł

const HeaderRight = styled.div` // Kontener na logo i przycisk
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const LogoImage = styled.img`
  height: 40px;
`;

const HeaderTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0;
`;

// NOWOŚĆ: Przycisk do trybu pełnoekranowego
const FullscreenButton = styled.button`
  background: none;
  border: 1px solid ${props => props.theme.colors.border};
  color: ${props => props.theme.colors.textSecondary};
  padding: 0.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  height: 40px;
  width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: ${props => props.theme.colors.border};
    color: ${props => props.theme.colors.textPrimary};
  }
`;

const Container = styled.div`
  display: flex;
  flex-grow: 1;
  height: 100%;
  min-height: 0;
`;

const LeftPanel = styled.div`
  flex: 3;
  padding: 2rem;
  border-right: 1px solid ${props => props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.5s ease;
  background-color: ${props => props.theme.colors.background};
`;

const StatusBox = styled.div`
  text-align: center;
  width: 100%;
`;

// ZMIANA: Kolory pobierane z propsów, a nie zdefiniowane na sztywno
const StatusText = styled.h1`
  font-size: 5rem;
  font-weight: 800;
  margin: 0 0 0 1.5rem;
  color: ${props => props.color};
  transition: color 0.5s ease;
`;

const StatusSubtext = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.textSecondary};
  margin-top: 0.5rem;
`;

const pulse = (color) => keyframes`
  0% { box-shadow: 0 0 0 0 ${color}77; }
  70% { box-shadow: 0 0 0 20px ${color}00; }
  100% { box-shadow: 0 0 0 0 ${color}00; }
`;

// ZMIANA: Kolory i animacja pobierane z propsów
const StatusIndicator = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: ${props => props.color};
  animation: ${props => pulse(props.color)} 2s infinite;
  transition: background-color 0.5s ease;
`;

const StatusDisplay = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CurrentMeetingInfo = styled.div`
  margin-top: 2rem;
  padding: 1rem 1.5rem;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: 1px solid ${props => props.theme.colors.border};
  max-width: 80%;
  margin-left: auto;
  margin-right: auto;
`;

const CurrentMeetingName = styled.p`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${props => props.theme.colors.textPrimary};
  margin: 0;
`;

const CurrentMeetingTime = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.colors.textSecondary};
  margin-top: 0.25rem;
`;

const Spinner = styled.div`
  border: 4px solid ${props => props.theme.colors.border};
  border-top: 4px solid ${props => props.theme.colors.statusFree};
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const RightPanel = styled.div`
  flex: 1;
  padding: 2rem;
  background-color: ${props => props.theme.colors.backgroundSecondary};
  color: #D1D5DB;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;

// --- GŁÓWNY KOMPONENT APLIKACJI ---
function App() {
  const [reservations, setReservations] = useState([]);
  const [currentMeeting, setCurrentMeeting] = useState(null);
  // NOWOŚĆ: Stan dla nadchodzącego spotkania
  const [upcomingMeeting, setUpcomingMeeting] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  // NOWOŚĆ: Stan dla trybu pełnoekranowego
  const [isFullscreen, setIsFullscreen] = useState(false);

  const fetchReservations = useCallback(async () => {
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/reservations');
      if (!response.ok) {
        throw new Error(`Błąd: ${response.statusText}`);
      }
      const data = await response.json();
      setReservations(data);
    } catch (err) {
      console.error("Nie udało się pobrać rezerwacji:", err);
      setError("Nie można połączyć się z serwerem. Sprawdź, czy jest uruchomiony i spróbuj ponownie.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReservations();
    const intervalId = setInterval(fetchReservations, 60000);
    return () => clearInterval(intervalId);
  }, [fetchReservations]);

  // ZMIANA: Całkowicie przebudowana logika sprawdzania statusu
  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const fifteenMinutesFromNow = new Date(now.getTime() + 15 * 60 * 1000);

      // 1. Sprawdź, czy jakieś spotkanie trwa TERAZ
      const meetingNow = reservations.find(res => {
        const start = new Date(res.startDateTime);
        const end = new Date(res.endDateTime);
        return now >= start && now < end;
      });

      if (meetingNow) {
        setCurrentMeeting(meetingNow);
        setUpcomingMeeting(null); // Jeśli jest zajęte, to nic nie jest "nadchodzące"
      } else {
        setCurrentMeeting(null);

        // 2. Jeśli nie, znajdź NAJBLIŻSZE nadchodzące spotkanie
        const nextMeeting = reservations
          .filter(res => new Date(res.startDateTime) > now)
          .sort((a, b) => new Date(a.startDateTime) - new Date(b.startDateTime))[0];
        
        // 3. Sprawdź, czy to spotkanie zaczyna się w ciągu 15 minut
        if (nextMeeting && new Date(nextMeeting.startDateTime) <= fifteenMinutesFromNow) {
          setUpcomingMeeting(nextMeeting);
        } else {
          setUpcomingMeeting(null);
        }
      }
    };

    checkStatus();
    const statusInterval = setInterval(checkStatus, 10000);
    return () => clearInterval(statusInterval);
  }, [reservations]);

  // NOWOŚĆ: Efekt do obsługi zmian trybu pełnoekranowego (np. wyjście przez ESC)
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // NOWOŚĆ: Funkcja do przełączania trybu pełnoekranowego
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const formatTime = (date) => format(new Date(date), 'HH:mm');

  // Logika do wyboru odpowiedniego statusu, tekstu i koloru
  let statusText, statusColor, statusSubText;
  if (currentMeeting) {
    statusText = 'Zajęty';
    statusColor = theme.colors.statusBusy;
    statusSubText = `Spotkanie trwa do ${formatTime(currentMeeting.endDateTime)}`;
  } else if (upcomingMeeting) {
    statusText = 'Wolny';
    statusColor = theme.colors.statusUpcoming;
    statusSubText = `Następne spotkanie o ${formatTime(upcomingMeeting.startDateTime)}`;
  } else {
    statusText = 'Wolny';
    statusColor = theme.colors.statusFree;
    statusSubText = 'Sala jest dostępna';
  }

  return (
    // NOWOŚĆ: Cała aplikacja jest opakowana w ThemeProvider
    <ThemeProvider theme={theme}>
      <AppWrapper>
        <Header>
          <HeaderLeft>
            <HeaderTitle>System Rezerwacji Sali</HeaderTitle>
          </HeaderLeft>
          <HeaderRight>
            {/* NOWOŚĆ: Przycisk pełnego ekranu */}
            <FullscreenButton onClick={toggleFullscreen} title="Tryb pełnoekranowy">
              {/* Prosta ikonka SVG dla przycisku */}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {isFullscreen 
                  ? <><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></>
                  : <><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></>
                }
              </svg>
            </FullscreenButton>
            <LogoImage src="/logo.svg" alt="Logo Firmy" />
          </HeaderRight>
        </Header>
        <Container>
          <LeftPanel>
            {isLoading ? (
              <Spinner />
            ) : error ? (
              <StatusBox>
                <StatusText color={theme.colors.statusBusy}>Błąd</StatusText>
                <StatusSubtext>{error}</StatusSubtext>
                <button onClick={fetchReservations} style={{marginTop: '1rem', padding: '0.5rem 1rem'}}>Spróbuj ponownie</button>
              </StatusBox>
            ) : (
              <StatusBox>
                <StatusDisplay>
                  <StatusIndicator color={statusColor} />
                  <StatusText color={statusColor}>{statusText}</StatusText>
                </StatusDisplay>
                <StatusSubtext>{statusSubText}</StatusSubtext>

                {currentMeeting && (
                  <CurrentMeetingInfo>
                    <CurrentMeetingName>{currentMeeting.name}</CurrentMeetingName>
                    <CurrentMeetingTime>
                      Zarezerwowane przez: {currentMeeting.organizer}
                    </CurrentMeetingTime>
                  </CurrentMeetingInfo>
                )}
              </StatusBox>
            )}
          </LeftPanel>
          <RightPanel>
            <UpcomingMeetings 
              reservations={reservations} 
              isLoading={isLoading}
            />
          </RightPanel>
        </Container>
      </AppWrapper>
    </ThemeProvider>
  );
}

export default App;