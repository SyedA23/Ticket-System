const STORAGE_KEY = "tickets";

export const getTicketsFromStorage = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

export const saveTicketsToStorage = (tickets) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
};
