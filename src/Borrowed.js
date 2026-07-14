function Borrowed({ borrowed, onReturn }) {
  return (
    <div>
      <h1 className="Texts">Borrowed Books</h1>

      <table>
        <thead>
          <tr>
            <th>Member</th>
            <th>Book</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {borrowed.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No books currently borrowed.
              </td>
            </tr>
          ) : (
            borrowed.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.book}</td>
                <td>
                  <button className="return-btn" onClick={() => onReturn(item.id)}>
                    Return
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Borrowed;
