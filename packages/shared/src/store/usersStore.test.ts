import { describe, it, expect, vi, afterEach } from "vitest";
import type { StateStorage } from "zustand/middleware";
import { createUsersStore } from "./usersStore";

function createMemoryStorage(): StateStorage {
  const map = new Map<string, string>();
  return {
    getItem: (name) => map.get(name) ?? null,
    setItem: (name, value) => { map.set(name, value); },
    removeItem: (name) => { map.delete(name); },
  };
}

const baseInput = { fullName: "John Doe", role: "MEMBER" as const };

describe("usersStore", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("create: prepends user, id non-empty, createdAt === updatedAt (valid ISO)", () => {
    const store = createUsersStore(createMemoryStorage());
    const user = store.getState().create(baseInput);

    expect(store.getState().users[0]).toEqual(user);
    expect(user.id).not.toBe("");
    expect(user.createdAt).toBe(user.updatedAt);
    expect(new Date(user.createdAt).toISOString()).toBe(user.createdAt);
  });

  it("update: changes fullName, updatedAt !== createdAt, createdAt and id unchanged", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));

    const store = createUsersStore(createMemoryStorage());
    const created = store.getState().create(baseInput);

    vi.setSystemTime(new Date("2024-01-01T00:00:01.000Z"));
    store.getState().update(created.id, { fullName: "Jane Doe", role: "STAFF" });

    const updated = store.getState().users[0];
    expect(updated.fullName).toBe("Jane Doe");
    expect(updated.id).toBe(created.id);
    expect(updated.createdAt).toBe(created.createdAt);
    expect(updated.updatedAt).not.toBe(created.createdAt);
  });

  it("remove: deletes user by id, others remain", () => {
    const store = createUsersStore(createMemoryStorage());
    const a = store.getState().create({ fullName: "Alice", role: "MEMBER" });
    const b = store.getState().create({ fullName: "Bob", role: "STAFF" });

    store.getState().remove(a.id);

    const users = store.getState().users;
    expect(users).toHaveLength(1);
    expect(users[0].id).toBe(b.id);
  });

  it("getById: returns user for known id, undefined for unknown", () => {
    const store = createUsersStore(createMemoryStorage());
    const user = store.getState().create(baseInput);

    expect(store.getState().getById(user.id)).toEqual(user);
    expect(store.getState().getById("non-existent-id")).toBeUndefined();
  });
});
