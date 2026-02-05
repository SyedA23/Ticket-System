
import "./TicketForm.css";


function TicketList({ tickets, updateStatus }) {
  return (
    <table className="ticket-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Category</th>
          <th>Status</th>
          <th>Created</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {tickets.map((t) => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.customerName}</td>
            <td>{t.category}</td>
            <td className={`status ${t.status.toLowerCase()}`}>
              {t.status}
            </td>
            <td>{new Date(t.createdAt).toLocaleString()}</td>
            <td>
              <select
                value={t.status}
                onChange={(e) =>
                  updateStatus(t.id, e.target.value)
                }
              >
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TicketList;
