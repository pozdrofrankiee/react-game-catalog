import { useState, useRef } from "react";
import GameCard, { priceText } from "./GameCard.jsx";
import SearchBar from "./SearchBar.jsx";

function detailImage(game) {
  const wide = game.image.replace("-cover", "");
  return [1, 5, 6, 7].includes(game.id) ? wide.replace(".jpg", "-hero.jpg") : wide;
}

function GameCatalog({ games }) {
  const [searchText, setSearchText] = useState("");
  const [selected, setSelected] = useState(games[0]);
  const dialog = useRef(null);


  function showDetails(game) {
    setSelected(game);
    dialog.current.showModal();
  }

  const query = searchText.trim().toLowerCase();
  const filteredGames = games.filter(game => game.title.toLowerCase().includes(query));

  return (
    <div className="game-catalog">
      <SearchBar searchText={searchText} onSearchChange={setSearchText} />


      <h2 className="list-title">
        {query ? "Wyniki wyszukiwania" : "Wszystkie gry"}
        <span>{filteredGames.length}</span>
      </h2>
      <div className="game-list">
        {filteredGames.map(game => (
          <GameCard key={game.id} game={game} onSelect={showDetails} />
        ))}
      </div>
      {!filteredGames.length && <p>Nie znaleziono gry.</p>}

      <dialog ref={dialog} aria-labelledby="game-title">
        <img src={detailImage(selected)} alt="" />
        <div className="p-4">
          <h2 id="game-title">{selected.title}</h2>
          <p className="game-card-genre">{selected.genre} · {selected.year}</p>
          <p className="game-card-description">{selected.description}</p>
          <p>{priceText(selected)} <small> (cena przykładowa)</small></p>
          <button className="btn btn-primary btn-sm" onClick={() => dialog.current.close()}>Zamknij</button>
        </div>
      </dialog>
    </div>
  );
}

export default GameCatalog;
