import { del, get, post, put, route } from 'remix/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: '/',
  items: route('items', {
    index: get('/'),
    new: get('/new'),
    show: get('/:id'),
    create: post('/'),
    edit: get('/:id/edit'),
    update: put('/:id'),
    destroy: del('/:id'),
  }),
})
