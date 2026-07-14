import { useState } from "react";

function BorrowForm({ allMembers, allBooks, onBorrow }) {
  const [member, setMember] = useState("");
  const [book, setBook] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (member === "" || book === "") {
      alert("Please select both member and book");
      return;
    }
    onBorrow(member, book);
    setMember("");
    setBook("");
  };

  return (
    <div className="borro">
      <form className="borrow-form" onSubmit={handleSubmit}>
        <label>Select Member:</label>
        <select value={member} onChange={(e) => setMember(e.target.value)}>
          <option value="">Choose Member</option>
          {allMembers.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <label>Select Book:</label>
        <select value={book} onChange={(e) => setBook(e.target.value)}>
          <option value="">Choose Book</option>
          {allBooks.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <button type="submit">Borrow</button>
      </form>
    </div>
  );
}

export default BorrowForm;
