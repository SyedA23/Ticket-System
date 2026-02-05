import { useEffect, useState } from "react";
import {
  getTicketsFromStorage,
  saveTicketsToStorage
} from "../utils/storage";

export default function useTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    setTickets(getTicketsFromStorage());
  }, []);

  const addTicket = (ticket) => {
    const newTicket = {
      ...ticket,
      id: Date.now(),
      status: "Open",
      createdAt: new Date().toISOString()
    };

    const updatedTickets = [newTicket, ...tickets];
    setTickets(updatedTickets);
    saveTicketsToStorage(updatedTickets);
  };

  const updateStatus = (id, status) => {
    const updatedTickets = tickets.map((t) =>
      t.id === id ? { ...t, status } : t
    );
    setTickets(updatedTickets);
    saveTicketsToStorage(updatedTickets);
  };

  return { tickets, addTicket, updateStatus };
}
