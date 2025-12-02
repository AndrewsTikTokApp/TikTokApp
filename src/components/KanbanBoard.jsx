import React from 'react';
import { DndContext, DragOverlay, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useDeals, STAGES } from '../context/DealContext';
import KanbanColumn from './KanbanColumn';

export default function KanbanBoard({ onEditDeal }) {
  const { deals, moveDeal, getDealsByStage } = useDeals();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      // Find if we dropped on a column
      const isColumn = STAGES.some(s => s.id === over.id);
      if (isColumn) {
        moveDeal(active.id, over.id);
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="flex-1 overflow-x-auto overflow-y-hidden hide-scrollbar">
        <div className="flex gap-4 p-4 min-h-full">
          {STAGES.map((stage) => (
            <KanbanColumn
              key={stage.id}
              stage={stage}
              deals={getDealsByStage(stage.id)}
              onEditDeal={onEditDeal}
            />
          ))}
        </div>
      </div>
    </DndContext>
  );
}



