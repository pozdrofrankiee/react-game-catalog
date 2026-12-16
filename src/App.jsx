import GameCatalog from "./components/GameCatalog.jsx";
import { games } from "./data/games.js";

function App() {
  return (
    <main className="container pb-5">
      <header className="app-header">
        <h1 className="app-title">Katalog gier</h1>
      </header>
      <GameCatalog games={games} />
    </main>
  );
}

export default App;
