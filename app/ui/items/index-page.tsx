import type { Handle } from 'remix/ui'

import type { Item } from '../../data/store.ts'
import { routes } from '../../routes.ts'
import { Document } from '../document.tsx'

export interface ItemsIndexPageProps {
  items: Item[]
}

export function ItemsIndexPage(handle: Handle<ItemsIndexPageProps>) {
  return () => {
    let { items } = handle.props
    return (
      <Document title="Items">
        <main style="max-width: 600px; margin: 40px auto; font-family: sans-serif; padding: 0 16px">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px">
            <h1 style="margin: 0">Items</h1>
            <a href={routes.items.new.href()} style="padding: 8px 16px; background: #2dacf9; color: #fff; text-decoration: none; border-radius: 4px">
              New Item
            </a>
          </div>
          {items.length === 0 ? (
            <p style="color: #888">No items yet. Create one!</p>
          ) : (
            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px">
              {items.map((item) => (
                <li style="border: 1px solid #ddd; border-radius: 6px; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center">
                  <span>
                    <strong>{item.name}</strong>
                    {item.description ? <span style="color: #666; margin-left: 8px">{item.description}</span> : null}
                  </span>
                  <a href={routes.items.show.href({ id: item.id })} style="color: #2dacf9; text-decoration: none">
                    View →
                  </a>
                </li>
              ))}
            </ul>
          )}
        </main>
      </Document>
    )
  }
}
