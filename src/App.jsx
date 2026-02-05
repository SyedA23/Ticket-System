import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import useTickets from "./hooks/useTickets";

function App() {
  const { tickets, addTicket, updateStatus } = useTickets();

  return (
    <main className="app-container">
      <TicketForm addTicket={addTicket} />
      <TicketList tickets={tickets} updateStatus={updateStatus} />
    </main>
  );
}

export default App;
