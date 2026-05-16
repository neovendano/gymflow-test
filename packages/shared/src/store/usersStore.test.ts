import { describe, it, expect, beforeEach, vi } from "vitest";
import { createUsersStore } from "./usersStore";

function makeTestStore() {
  const storage = new Map<string, string>();
  const inMemoryStorage = {
    getItem: (k: string) => storage.get(k) ?? null,
    setItem: (k: string, v: string) => { storage.set(k, v); },
    removeItem: (k: string) => { storage.delete(k); },
  };
  return createUsersStore(inMemoryStorage);
}

describe("usersStore", () => {
  let store: ReturnType<typeof createUsersStore>;

  beforeEach(() => {
    store = makeTestStore();
  });

  it("create: новий юзер з'являється першим у users[]", () => {
    const first = store.getState().create({ fullName: "Alice Smith", role: "MEMBER" });
    const second = store.getState().create({ fullName: "Bob Jones", role: "STAFF" });
    expect(store.getState().users[0].id).toBe(second.id);
    expect(store.getState().users[1].id).toBe(first.id);
  });

  it("create: повертає об'єкт з id, createdAt, updatedAt", () => {
    const user = store.getState().create({ fullName: "Alice Smith", role: "MEMBER" });
    expect(user.id).toBeDefined();
    expect(user.createdAt).toBeDefined();
    expect(user.updatedAt).toBeDefined();
    expect(user.fullName).toBe("Alice Smith");
    expect(user.role).toBe("MEMBER");
  });

  it("update: змінює поля і оновлює updatedAt (updatedAt > createdAt)", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));

    const user = store.getState().create({ fullName: "Alice Smith", role: "MEMBER" });

    vi.advanceTimersByTime(1000);
    store.getState().update(user.id, { fullName: "Alice Updated", role: "STAFF" });

    const updated = store.getState().getById(user.id)!;
    expect(updated.fullName).toBe("Alice Updated");
    expect(updated.role).toBe("STAFF");
    expect(updated.updatedAt > user.createdAt).toBe(true);

    vi.useRealTimers();
  });

  it("remove: юзера більше немає у users[]", () => {
    const user = store.getState().create({ fullName: "Alice Smith", role: "MEMBER" });
    store.getState().remove(user.id);
    expect(store.getState().users.find((u) => u.id === user.id)).toBeUndefined();
    expect(store.getState().users).toHaveLength(0);
  });
});
