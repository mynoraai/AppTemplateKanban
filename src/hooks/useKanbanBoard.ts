import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { KanbanBoard, Task, ColumnId } from '../types/kanban';

const STORAGE_KEY = 'kanban-board-data';

/**
 * Initial Kanban board state
 */
const initialBoardState: KanbanBoard = {
  tasks: {},
  columns: {
    'todo': {
      id: 'todo',
      title: 'To Do',
      taskIds: [],
    },
    'in-progress': {
      id: 'in-progress',
      title: 'In Progress',
      taskIds: [],
    },
    'done': {
      id: 'done',
      title: 'Done',
      taskIds: [],
    },
  },
  columnOrder: ['todo', 'in-progress', 'done'],
};

/**
 * Custom hook for managing Kanban board state with localStorage persistence
 */
export function useKanbanBoard() {
  const [board, setBoard] = useLocalStorage<KanbanBoard>(
    STORAGE_KEY,
    initialBoardState
  );

  /**
   * Add a new task to a column
   */
  const addTask = useCallback((columnId: ColumnId, title: string, description?: string) => {
    const taskId = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newTask: Task = {
      id: taskId,
      title,
      description,
      columnId,
      createdAt: new Date(),
    };

    setBoard((prevBoard) => ({
      ...prevBoard,
      tasks: {
        ...prevBoard.tasks,
        [taskId]: newTask,
      },
      columns: {
        ...prevBoard.columns,
        [columnId]: {
          ...prevBoard.columns[columnId],
          taskIds: [...prevBoard.columns[columnId].taskIds, taskId],
        },
      },
    }));
  }, [setBoard]);

  /**
   * Update an existing task
   */
  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setBoard((prevBoard) => {
      const task = prevBoard.tasks[taskId];
      if (!task) return prevBoard;

      return {
        ...prevBoard,
        tasks: {
          ...prevBoard.tasks,
          [taskId]: {
            ...task,
            ...updates,
            updatedAt: new Date(),
          },
        },
      };
    });
  }, [setBoard]);

  /**
   * Delete a task
   */
  const deleteTask = useCallback((taskId: string) => {
    setBoard((prevBoard) => {
      const task = prevBoard.tasks[taskId];
      if (!task) return prevBoard;

      const { [taskId]: deletedTask, ...remainingTasks } = prevBoard.tasks;
      const column = prevBoard.columns[task.columnId];

      return {
        ...prevBoard,
        tasks: remainingTasks,
        columns: {
          ...prevBoard.columns,
          [task.columnId]: {
            ...column,
            taskIds: column.taskIds.filter((id) => id !== taskId),
          },
        },
      };
    });
  }, [setBoard]);

  /**
   * Move a task from one column to another
   */
  const moveTask = useCallback((
    taskId: string,
    sourceColumnId: ColumnId,
    destinationColumnId: ColumnId,
    destinationIndex: number
  ) => {
    setBoard((prevBoard) => {
      const task = prevBoard.tasks[taskId];
      if (!task) return prevBoard;

      const sourceColumn = prevBoard.columns[sourceColumnId];
      const destinationColumn = prevBoard.columns[destinationColumnId];

      // Remove from source column
      const newSourceTaskIds = sourceColumn.taskIds.filter((id) => id !== taskId);

      // Add to destination column
      const newDestinationTaskIds = [...destinationColumn.taskIds];
      newDestinationTaskIds.splice(destinationIndex, 0, taskId);

      return {
        ...prevBoard,
        tasks: {
          ...prevBoard.tasks,
          [taskId]: {
            ...task,
            columnId: destinationColumnId,
            updatedAt: new Date(),
          },
        },
        columns: {
          ...prevBoard.columns,
          [sourceColumnId]: {
            ...sourceColumn,
            taskIds: newSourceTaskIds,
          },
          [destinationColumnId]: {
            ...destinationColumn,
            taskIds: newDestinationTaskIds,
          },
        },
      };
    });
  }, [setBoard]);

  /**
   * Clear all tasks from the board
   */
  const clearBoard = useCallback(() => {
    setBoard(initialBoardState);
  }, [setBoard]);

  return {
    board,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    clearBoard,
  };
}
