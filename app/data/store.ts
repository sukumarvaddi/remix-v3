export interface Item {
  id: string
  name: string
  description: string
  createdAt: string
}

let nextId = 1
const items = new Map<string, Item>()

export const store = {
  list(): Item[] {
    return Array.from(items.values())
  },
  find(id: string): Item | undefined {
    return items.get(id)
  },
  create(data: { name: string; description: string }): Item {
    let id = String(nextId++)
    let item: Item = { id, name: data.name, description: data.description, createdAt: new Date().toISOString() }
    items.set(id, item)
    return item
  },
  update(id: string, data: { name: string; description: string }): Item | undefined {
    let item = items.get(id)
    if (!item) return undefined
    let updated: Item = { ...item, name: data.name, description: data.description }
    items.set(id, updated)
    return updated
  },
  delete(id: string): boolean {
    return items.delete(id)
  },
}
