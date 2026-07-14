function Navbar({ currentPage, setPage }) {
  const links = [
    { key: "dashboard", label: "Dashboard" },
    { key: "books", label: "Books" },
    { key: "members", label: "Members" },
    { key: "borrowed", label: "Borrowed" },
    { key: "borrow", label: "Borrow Book" },
  ];

  return (
    <nav className="navbar">
      <h2>📚 Library Dashboard</h2>
      <div className="links">
        {links.map((link) => (
          <button
            key={link.key}
            className={currentPage === link.key ? "active-link" : ""}
            onClick={() => setPage(link.key)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
