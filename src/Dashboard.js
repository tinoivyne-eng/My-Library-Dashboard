function Dashboard({ borrowed }) {
  const totalBooks = 5;
  const totalMembers = 5;
  const borrowedBooks = borrowed.length;

  return (
    <div>
      <h1 className="Texts">Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h2>{totalBooks}</h2>
          <p>Total Books</p>
        </div>

        <div className="card">
          <h2>{totalMembers}</h2>
          <p>Members</p>
        </div>

        <div className="card">
          <h2>{borrowedBooks}</h2>
          <p>Borrowed Books</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
