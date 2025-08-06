import React, { useContext } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { CollectionContext } from '../context/CollectionContext';
import PokemonCard from './PokemonCard';
import './MyCollection.css';

function MyCollection() {
  const { collection, reorderCollection, removePokemonFromCollection } = useContext(CollectionContext);

  const onDragEnd = (result) => {    
    if (!result.destination) {
      return;
    }
    reorderCollection(result.source.index, result.destination.index);
  };

  if (collection.length === 0) {
    return <div className="empty-collection-message">Your collection is empty. Go add some Pokemon!</div>;
  }

  return (
    <div className="my-collection">
      <h1 className="page-title">My Collection</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="collection">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="collection-grid"
            >
              {collection.map((pokemon, index) => (
                <Draggable key={pokemon.id} draggableId={pokemon.id.toString()} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`draggable-card ${snapshot.isDragging ? 'is-dragging' : ''}`}
                    >
                      <PokemonCard
                        pokemon={pokemon}
                        onRemove={removePokemonFromCollection}
                        isCollection
                      />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default MyCollection;