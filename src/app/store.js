import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      tasks: [],
      draggedTask: null,

      addTask: (title, state) => {
        const trimmedTitle = title.trim();
        if (trimmedTitle.length === 0) {
          return;
        }

        set((store) => ({
          tasks: [
            ...store.tasks,
            {
              id: crypto.randomUUID(),
              title: trimmedTitle,
              state,
            },
          ],
        }));
      },

      deleteTask: (id) =>
        set((store) => ({
          tasks: store.tasks.filter((task) => task.id !== id),
        })),

      setDraggedTask: (id) => set({ draggedTask: id }),

      moveTask: (id, state) =>
        set((store) => ({
          tasks: store.tasks.map((task) =>
            task.id === id ? { ...task, state } : task,
          ),
        })),
    }),
    {
      name: "Tasks-storage",
      merge: (persistedState, currentState) => {
        const persistedTasks = Array.isArray(persistedState?.tasks)
          ? persistedState.tasks
          : [];

        return {
          ...currentState,
          ...persistedState,
          tasks: persistedTasks.map((task) =>
            task.id
              ? task
              : {
                  ...task,
                  id: crypto.randomUUID(),
                },
          ),
        };
      },
    },
  ),
);
