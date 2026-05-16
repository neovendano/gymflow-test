import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { StateStorage } from "zustand/middleware";
import { getStorage } from "./storage";
import { makeId } from "../utils/id";
import { type User, type UserFormValues } from "../schemas/user";

export interface UsersState {
  users: User[];
  getById: (id: string) => User | undefined;
  create: (input: UserFormValues) => User;
  update: (id: string, input: UserFormValues) => void;
  remove: (id: string) => void;
}

export function createUsersStore(storageAdapter?: StateStorage) {
  return create<UsersState>()(
    persist(
      (set, get) => ({
        users: [],
        getById: (id) => get().users.find((u) => u.id === id),
        create: (input) => {
          const now = new Date().toISOString();
          const user: User = { ...input, id: makeId(), createdAt: now, updatedAt: now };
          set((state) => ({ users: [user, ...state.users] }));
          return user;
        },
        update: (id, input) => {
          set((state) => ({
            users: state.users.map((u) =>
              u.id === id
                ? { ...u, ...input, updatedAt: new Date().toISOString() }
                : u
            ),
          }));
        },
        remove: (id) => {
          set((state) => ({ users: state.users.filter((u) => u.id !== id) }));
        },
      }),
      {
        name: "gymflow:users",
        storage: createJSONStorage(storageAdapter ? () => storageAdapter : getStorage),
      }
    )
  );
}

export const useUsersStore = createUsersStore();
