function Books({ allBooks, borrowed }) {
  const isBorrowed = (bookName) => borrowed.some((item) => item.book === bookName);

  return (
    <div>
      <h1 className="Texts">Books</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Book Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {allBooks.map((book, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{book}</td>
              <td>{isBorrowed(book) ? "Borrowed" : "Available"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Books;
