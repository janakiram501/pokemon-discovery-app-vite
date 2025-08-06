
import React, { useRef, useCallback, useContext } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';
import PokemonCard from './PokemonCard';
import { CollectionContext } from '../context/CollectionContext';
import './PokemonDiscovery.css';


const fetchPokemons = async ({ pageParam = 0 }) => {
  const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=6&offset=${pageParam}`);
  const pokemonList = res.data.results;
  const pokemonDetails = await Promise.all(
    pokemonList.map(async (pokemon) => {
      const detailsRes = await axios.get(pokemon.url);
      return detailsRes.data;
    })
  );
  return { ...res.data, results: pokemonDetails };
};

function PokemonDiscovery() {
  const { addPokemonToCollection } = useContext(CollectionContext);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    
    queryKey: ['pokemons'], 
    queryFn: fetchPokemons, 
    getNextPageParam: (lastPage) => {
      if (!lastPage.next) return undefined;
      const nextUrl = new URL(lastPage.next);
      return nextUrl.searchParams.get('offset');
    },
    staleTime: 5 * 60 * 1000, 
    cacheTime: 10 * 60 * 1000, 
  });

  const observer = useRef();
  const lastPokemonElementRef = useCallback(node => {
    if (isFetchingNextPage) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });
    if (node) observer.current.observe(node);
  }, [isFetchingNextPage, hasNextPage, fetchNextPage]);

  if (status === 'loading') return <div className="loading-message">Loading Pokemon...</div>;
  if (status === 'error') return <div className="error-message">Error fetching data.</div>;

  if (!data) return null; 
  return (
    <div className="pokemon-discovery">
      <h1 className="page-title">Pokemon Discovery</h1>
      <div className="pokemon-grid">
        {data.pages.map((page, i) => (
          <React.Fragment key={i}>
            {page.results.map((pokemon, index) => {
              if (data.pages.length === i + 1 && page.results.length === index + 1) {
                return (
                  <div ref={lastPokemonElementRef} key={pokemon.id}>
                    <PokemonCard
                      pokemon={pokemon}
                      onAdd={() => addPokemonToCollection(pokemon)}
                    />
                  </div>
                );
              } else {
                return (
                  <PokemonCard
                    key={pokemon.id}
                    pokemon={pokemon}
                    onAdd={() => addPokemonToCollection(pokemon)}
                  />
                );
              }
            })}
          </React.Fragment>
        ))}
      </div>
      {isFetchingNextPage && <div className="loading-message">Loading more...</div>}
      {!hasNextPage && <div className="end-message">You have seen all the Pokemon!</div>}
    </div>
  );
}

export default PokemonDiscovery;