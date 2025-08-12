// To jest Twój zaktualizowany plik serwera backendu

const express = require('express');
const cors = require('cors');
const axios = require('axios'); // Potrzebne do pobierania danych z URL
const ical = require('node-ical'); // Potrzebne do parsowania danych .ics

const app = express();
const PORT = 5000;

// Middleware (bez zmian)
app.use(cors());
app.use(express.json());

// Link do Twojego kalendarza ICS
const ICS_URL = 'https://outlook.office365.com/owa/calendar/fa19e612f1784e0d9675013b39e5ba76@tekom.pl/ac2fa59f9bfc4951827ce3728a8d7a443488327026325190464/calendar.ics';

// --- ZMODYFIKOWANY ENDPOINT GET ---
// Teraz za każdym razem pobiera świeże dane z kalendarza
app.get('/reservations', async (req, res) => {
  try {
    // 1. Pobierz dane z linku ICS
    const response = await axios.get(ICS_URL);
    const icsData = response.data;

    // 2. Sparsuj dane ICS na obiekt JavaScript
    const events = ical.parseICS(icsData);

    // 3. Przekształć dane na format, którego oczekuje nasz frontend
    const reservations = [];
    for (const key in events) {
      const event = events[key];
      if (event.type === 'VEVENT') { // Upewnij się, że to wydarzenie
        reservations.push({
          id: event.uid, // Używamy unikalnego ID z kalendarza
          name: event.summary, // Tytuł spotkania
          startDateTime: event.start, // Data rozpoczęcia
          endDateTime: event.end,   // Data zakończenia
        });
      }
    }
    
    // 4. Wyślij przetworzone dane
    res.json(reservations);

  } catch (error) {
    console.error('Błąd podczas pobierania danych z kalendarza:', error);
    res.status(500).send('Wystąpił błąd serwera przy pobieraniu danych z kalendarza.');
  }
});

// --- WAŻNA INFORMACJA O ENDPOINCIE POST ---
// Poniższy endpoint POST nie będzie już działał poprawnie, ponieważ nie możemy
// dodawać rezerwacji do zewnętrznego kalendarza za pomocą tej prostej metody.
// Źródłem prawdy jest teraz kalendarz Outlook, a nie nasza lokalna tablica.
// Zostawiam go tutaj w komentarzu dla celów archiwalnych.
/*
app.post('/reservations', (req, res) => {
  // ... logika dodawania, która już nie ma zastosowania ...
});
*/

// Uruchomienie serwera (bez zmian)
app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT} i pobiera dane z kalendarza ICS.`);
});