// src/data/reservations.js

// Funkcja pomocnicza do tworzenia dat na dzisiaj
const createDate = (hours, minutes) => {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

// --- NOWA FUNKCJA POMOCNICZA ---
// Funkcja do tworzenia dat w przyszłości
const createFutureDate = (daysInFuture, hours, minutes) => {
  const date = new Date();
  date.setDate(date.getDate() + daysInFuture); // Ustawia dzień w przyszłości
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
// ------------------------------

export const initialReservations = [
  // Spotkanie, które już się odbyło
  {
    id: 1,
    name: 'Daily Stand-up',
    startDateTime: createDate(9, 0),
    endDateTime: createDate(9, 15),
  },
  // Spotkanie, które może trwać teraz (zależnie od godziny)
  {
    id: 2,
    name: 'Omówienie projektu "Orion"',
    startDateTime: createDate(11, 0),
    endDateTime: createDate(12, 30),
  },
  // Nadchodzące spotkania na dzisiaj
  {
    id: 3,
    name: 'Spotkanie z klientem',
    startDateTime: createDate(15, 0),
    endDateTime: createDate(16, 0),
  },
  // --- NOWE SPOTKANIE NA JUTRO ---
  {
    id: 4,
    name: 'Warsztaty z nowego frameworka',
    startDateTime: createFutureDate(1, 10, 0), // 1 = jutro, o 10:00
    endDateTime: createFutureDate(1, 13, 0),
  },
];