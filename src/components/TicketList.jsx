import { updateStatus } from "./api";

function TicketList({ tickets, refresh }) {
  const changeStatus = async (id, status) => {
    await updateStatus(id, status);
    refresh();
  };

  return (
    <table>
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
        {tickets.map(t => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.customerName}</td>
            <td>{t.category}</td>
            <td>{t.status}</td>
            <td>{new Date(t.createdAt).toLocaleString()}</td>
            <td>
              <select
                value={t.status}
                onChange={e => changeStatus(t.id, e.target.value)}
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
