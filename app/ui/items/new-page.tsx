import type { Handle } from 'remix/ui'

import { NewItemForm } from '../../assets/items/new-form.tsx'
import { Document } from '../document.tsx'

export interface ItemsNewPageProps {
  serverErrors?: { name?: string; description?: string }
  serverValues?: { name?: string; description?: string }
}

export function ItemsNewPage(handle: Handle<ItemsNewPageProps>) {
  return () => {
    let { serverErrors, serverValues } = handle.props
    return (
      <Document title="New Item">
        <main style="max-width: 480px; margin: 40px auto; font-family: sans-serif; padding: 0 16px">
          <h1>New Item</h1>
          <NewItemForm serverErrors={serverErrors} serverValues={serverValues} />
        </main>
      </Document>
    )
  }
}
