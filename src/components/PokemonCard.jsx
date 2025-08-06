import React from 'react';
import './PokemonCard.css';

function PokemonCard({ pokemon, onAdd, onRemove, isCollection }) {
  const renderTypes = () => {
    return pokemon.types.map(typeInfo => (
      <span key={typeInfo.type.name} className={`type-tag ${typeInfo.type.name}`}>
        {typeInfo.type.name}
      </span>
    ));
  };
 
  const fallbackImage = "https://placehold.co/120x120/cccccc/000000?text=No+Image"; 

  const imageUrl = pokemon.sprites && pokemon.sprites.front_default 
                   ? pokemon.sprites.front_default 
                   : fallbackImage;

  return (
    <div className="pokemon-card">
      <img
        src={imageUrl}
        alt={pokemon.name}
        className="pokemon-image"       
        onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
      />
      <h3 className="pokemon-name">{pokemon.name}</h3>
      <div className="pokemon-types">
        {renderTypes()}
      </div>
      <div className="pokemon-stats">
        <p>HP: {pokemon.stats[0].base_stat}</p>
        <p>Attack: {pokemon.stats[1].base_stat}</p>
        <p>Defense: {pokemon.stats[2].base_stat}</p>
      </div>
      {isCollection ? (
        <button onClick={() => onRemove(pokemon.id)} className="remove-button">
          Remove
        </button>
      ) : (
        <button onClick={() => onAdd(pokemon)} className="add-button">
          + Add to Collection
        </button>
      )}
    </div>
  );
}

export default PokemonCard;