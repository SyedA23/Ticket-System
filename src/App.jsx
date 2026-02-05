import { useEffect, useState } from "react";
import { getTickets } from "./api";
import TicketForm from "./TicketForm";
import TicketList from "./TicketList";

function App() {
  const [tickets, setTickets] = useState([]);

  const fetchTickets = async () => {
    const res = await getTickets();
    setTickets(res.data);
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <>
      <h2>Customer Support Ticket System</h2>
      <TicketForm refresh={fetchTickets} />
      <TicketList tickets={tickets} refresh={fetchTickets} />
    </>
  );
}

export default App;
