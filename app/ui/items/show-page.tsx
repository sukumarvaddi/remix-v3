import type { Handle } from 'remix/ui'

import type { Item } from '../../data/store.ts'
import { routes } from '../../routes.ts'
import { Document } from '../document.tsx'

export interface ItemsShowPageProps {
  item: Item
}

export function ItemsShowPage(handle: Handle<ItemsShowPageProps>) {
  return () => {
    let { item } = handle.props
    return (
      <Document title={item.name}>
        <main style="max-width: 480px; margin: 40px auto; font-family: sans-serif; padding: 0 16px">
          <a href={routes.items.index.href()} style="color: #2dacf9; text-decoration: none">← All Items</a>
          <h1 style="margin-top: 12px">{item.name}</h1>
          <p style="color: #555">{item.description || <em>No description</em>}</p>
          <p style="color: #999; font-size: 0.85em">Created: {item.createdAt}</p>
          <div style="display: flex; gap: 8px; margin-top: 24px">
            <a href={routes.items.edit.href({ id: item.id })} style="padding: 8px 16px; background: #2dacf9; color: #fff; text-decoration: none; border-radius: 4px">
              Edit
            </a>
            <form method="POST" action={routes.items.destroy.href({ id: item.id })} style="display: inline">
              <input type="hidden" name="_method" value="DELETE" />
              <button type="submit" style="padding: 8px 16px; background: #e74c3c; color: #fff; border: none; border-radius: 4px; cursor: pointer">
                Delete
              </button>
            </form>
          </div>
        </main>
      </Document>
    )
  }
}
