// src/mockData.js

export const generateInitialReservations = () => {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);

  return [
    {
      id: 1,
      name: 'Spotkanie projektowe "AION"',
      startDateTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 0, 0),
      endDateTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 30, 0),
    },
    {
      id: 2,
      name: 'Review kwartalne',
      startDateTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0, 0),
      endDateTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 15, 0, 0),
    },
    {
      id: 3,
      name: 'Planowanie sprintu',
      startDateTime: new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 9, 0, 0),
      endDateTime: new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 11, 0, 0),
    },
    {
        id: 4,
        name: 'Prezentacja dla klienta',
        startDateTime: new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate(), 13, 0, 0),
        endDateTime: new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate(), 14, 0, 0),
    }
  ];
};