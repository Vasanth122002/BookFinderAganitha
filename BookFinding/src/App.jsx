import "./App.css";
import Searching from "./Searching";

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <div className="container">
          <h1 className="header-title"> Find books </h1>
          <p className="header-subtitle">Powered by Open Library Data</p>
        </div>
      </header>
      <main className="maincontent">
        <Searching />
      </main>
    </div>
  );
}

export default App;
