import { useState } from "react";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";
import Books from "./Books";
import Members from "./Members";
import Borrowed from "./Borrowed";
import BorrowForm from "./BorrowForm";


const ALL_BOOKS = ["Maths", "English", "Science", "History", "Geography"];
const ALL_MEMBERS = ["Vincho", "Layton", "Sean", "Prince", "Dilan"];

function App() {
  const [page, setPage] = useState("dashboard");

 
  const [borrowed, setBorrowed] = useState([
    { id: 1, name: "Sean", book: "Maths" },
    { id: 2, name: "Vincho", book: "English" },
  ]);

  const addBorrow = (member, book) => {
    const newBorrow = { id: Date.now(), name: member, book: book };
    setBorrowed((prev) => [...prev, newBorrow]);
    setPage("borrowed");
  };

  const returnBook = (id) => {
    setBorrowed((prev) => prev.filter((item) => item.id !== id));
  };

  const renderPage = () => {
    if (page === "dashboard") return <Dashboard borrowed={borrowed} />;
    if (page === "books") return <Books allBooks={ALL_BOOKS} borrowed={borrowed} />;
    if (page === "members") return <Members allMembers={ALL_MEMBERS} />;
    if (page === "borrowed") return <Borrowed borrowed={borrowed} onReturn={returnBook} />;
    if (page === "borrow")
      return <BorrowForm allMembers={ALL_MEMBERS} allBooks={ALL_BOOKS} onBorrow={addBorrow} />;
  };

  return (
    <div className="App">
      <Navbar currentPage={page} setPage={setPage} />
      <div className="container">{renderPage()}</div>
    </div>
  );
}

export default App;
