import type { Handle } from 'remix/ui'

import type { Item } from '../../data/store.ts'
import { routes } from '../../routes.ts'
import { Document } from '../document.tsx'

export interface ItemsEditPageProps {
  item: Item
  errors?: { name?: string; description?: string }
}

export function ItemsEditPage(handle: Handle<ItemsEditPageProps>) {
  return () => {
    let { item, errors } = handle.props
    return (
      <Document title={`Edit ${item.name}`}>
        <main style="max-width: 480px; margin: 40px auto; font-family: sans-serif; padding: 0 16px">
          <a href={routes.items.show.href({ id: item.id })} style="color: #2dacf9; text-decoration: none">← Back</a>
          <h1 style="margin-top: 12px">Edit Item</h1>
          <form method="POST" action={routes.items.update.href({ id: item.id })}>
            <input type="hidden" name="_method" value="PUT" />
            <div style="margin-bottom: 16px">
              <label style="display: block; margin-bottom: 4px; font-weight: 600">Name</label>
              <input
                type="text"
                name="name"
                value={item.name}
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box"
                required
              />
              {errors?.name ? <p style="color: red; margin: 4px 0 0">{errors.name}</p> : null}
            </div>
            <div style="margin-bottom: 24px">
              <label style="display: block; margin-bottom: 4px; font-weight: 600">Description</label>
              <textarea
                name="description"
                rows={3}
                defaultValue={item.description}
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box"
              />
            </div>
            <div style="display: flex; gap: 8px">
              <button type="submit" style="padding: 8px 20px; background: #2dacf9; color: #fff; border: none; border-radius: 4px; cursor: pointer">
                Update
              </button>
              <a href={routes.items.show.href({ id: item.id })} style="padding: 8px 16px; color: #555; text-decoration: none">
                Cancel
              </a>
            </div>
          </form>
        </main>
      </Document>
    )
  }
}
