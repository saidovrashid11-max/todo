declare module "react-beautiful-dnd" {
    import type React from "react"

    export interface DroppableProvided {
        innerRef(element: HTMLElement | null): void
        droppableProps: Record<string, unknown>
        placeholder?: React.ReactNode
    }

    export interface DraggableProvided {
        innerRef(element: HTMLElement | null): void
        draggableProps: Record<string, unknown>
        dragHandleProps: Record<string, unknown>
    }

    export interface DragDropContextProps {
        onDragEnd: (result: any) => void
        children: React.ReactNode
    }

    export interface DroppableProps {
        droppableId: string
        children: (provided: DroppableProvided) => React.ReactNode
    }

    export interface DraggableProps {
        draggableId: string
        index: number
        children: (provided: DraggableProvided) => React.ReactNode
    }

    export const DragDropContext: React.ComponentType<DragDropContextProps>
    export const Droppable: React.ComponentType<DroppableProps>
    export const Draggable: React.ComponentType<DraggableProps>
}
