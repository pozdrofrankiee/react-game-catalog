export function priceText(game) {
  return game.price.toFixed(2).replace(".", ",") + " zł";
}

function GameCard({ game, onSelect }) {
  return (
    <article className="game-card">
      <button className="details" onClick={() => onSelect(game)}>
        <img className="game-card-image" src={game.image} alt="" />
        <span className="game-card-genre">{game.genre} · {game.year}</span>
        <span className="game-card-title">{game.title}</span>
        <span className="game-card-description">{game.description}</span>
        <span className="game-card-price">{priceText(game)}</span>
      </button>
    </article>
  );
}

export default GameCard;
