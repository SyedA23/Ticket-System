import { useState } from "react";
import "./TicketForm.css";

function TicketForm({ addTicket }) {
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    category: "General",
    description: ""
  });

  const submitHandler = (e) => {
    e.preventDefault();
    addTicket(form);
    setForm({
      customerName: "",
      email: "",
      category: "General",
      description: ""
    });
  };

  return (
    <form className="ticket-form" onSubmit={submitHandler}>
      <h3>Create Support Ticket</h3>

      <input
        placeholder="Customer Name"
        required
        value={form.customerName}
        onChange={(e) => setForm({ ...form, customerName: e.target.value })}
      />

      <input
        placeholder="Email"
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option>Payment</option>
        <option>Technical</option>
        <option>General</option>
      </select>

      <textarea
        placeholder="Issue Description"
        required
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <button type="submit">Submit Ticket</button>
    </form>
  );
}

export default TicketForm;
