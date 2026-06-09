import { createController } from 'remix/router'
import { redirect } from 'remix/response/redirect'

import { store } from '../../data/store.ts'
import { routes } from '../../routes.ts'
import { ItemsEditPage } from '../../ui/items/edit-page.tsx'
import { ItemsIndexPage } from '../../ui/items/index-page.tsx'
import { ItemsNewPage } from '../../ui/items/new-page.tsx'
import { ItemsShowPage } from '../../ui/items/show-page.tsx'

export default createController(routes.items, {
  actions: {
    index(context) {
      let items = store.list()
      return context.render(<ItemsIndexPage items={items} />)
    },

    new(context) {
      return context.render(<ItemsNewPage />)
    },

    async create(context) {
      let formData = context.formData
      let name = (formData.get('name') as string | null)?.trim() ?? ''
      let description = (formData.get('description') as string | null)?.trim() ?? ''

      if (!name) {
        return context.render(
          <ItemsNewPage serverErrors={{ name: 'Name is required' }} serverValues={{ name, description }} />,
          { status: 400 },
        )
      }

      let item = store.create({ name, description })
      return redirect(routes.items.show.href({ id: item.id }), 303)
    },

    show(context) {
      let item = store.find(context.params.id)
      if (!item) return new Response('Not Found', { status: 404 })
      return context.render(<ItemsShowPage item={item} />)
    },

    edit(context) {
      let item = store.find(context.params.id)
      if (!item) return new Response('Not Found', { status: 404 })
      return context.render(<ItemsEditPage item={item} />)
    },

    async update(context) {
      let item = store.find(context.params.id)
      if (!item) return new Response('Not Found', { status: 404 })

      let formData = context.formData
      let name = (formData.get('name') as string | null)?.trim() ?? ''
      let description = (formData.get('description') as string | null)?.trim() ?? ''

      if (!name) {
        return context.render(
          <ItemsEditPage item={item} errors={{ name: 'Name is required' }} />,
          { status: 400 },
        )
      }

      let updated = store.update(context.params.id, { name, description })!
      return redirect(routes.items.show.href({ id: updated.id }), 303)
    },

    async destroy(context) {
      store.delete(context.params.id)
      return redirect(routes.items.index.href(), 303)
    },
  },
})
