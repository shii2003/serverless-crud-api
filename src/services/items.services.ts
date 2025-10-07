type Item = { id: string; name: string; description?: string; };

const items: Record<string, Item> = {};

export async function getAll(): Promise<Item[]> {
    return Object.values(items);
}

export async function getById(id: string): Promise<Item | null> {
    return items[id] ?? null;
}

export async function create(data: Partial<Item>): Promise<Item> {
    const id = Date.now().toString();
    const item: Item = { id, name: data.name || "", description: data.description };
    items[id] = item;
    return item;
}

export async function update(id: string, data: Partial<Item>): Promise<Item | null> {
    if (!items[id]) return null;
    items[id] = { ...items[id], ...data };
    return items[id];
}

export async function remove(id: string): Promise<boolean> {
    if (!items[id]) return false;
    delete items[id];
    return true;
}
