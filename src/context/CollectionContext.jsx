import React, { createContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const CollectionContext = createContext();

export function CollectionProvider({ children }) {
  const [collection, setCollection] = useLocalStorage('pokemon-collection', []);

  const addPokemonToCollection = (pokemon) => {   
    if (!collection.some(p => p.id === pokemon.id)) {
      setCollection([...collection, pokemon]);
    }
  };

  const removePokemonFromCollection = (pokemonId) => {
    setCollection(collection.filter(pokemon => pokemon.id !== pokemonId));
  };

  const reorderCollection = (startIndex, endIndex) => {
    const result = Array.from(collection);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setCollection(result);
  };

  return (
    <CollectionContext.Provider value={{
      collection,
      addPokemonToCollection,
      removePokemonFromCollection,
      reorderCollection
    }}>
      {children}
    </CollectionContext.Provider>
  );
}