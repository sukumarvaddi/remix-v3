import { clientEntry, on, type Handle, type SerializableProps } from 'remix/ui'

import { routes } from '../../routes.ts'

export interface NewItemFormProps extends SerializableProps {
  serverErrors?: { name?: string; description?: string }
  serverValues?: { name?: string; description?: string }
}

interface FieldErrors {
  name?: string
  description?: string
}

function validate(name: string, description: string): FieldErrors {
  let errors: FieldErrors = {}
  if (!name.trim()) {
    errors.name = 'Name is required'
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }
  if (description.length > 200) {
    errors.description = 'Description must be 200 characters or fewer'
  }
  return errors
}

export const NewItemForm = clientEntry(
  import.meta.url,
  function NewItemForm(handle: Handle<NewItemFormProps>) {
    console.log(handle)
    let name = handle.props.serverValues?.name ?? ''
    let description = handle.props.serverValues?.description ?? ''
    let errors: FieldErrors = handle.props.serverErrors ?? {}
    let touched = { name: false, description: false }

    return () => (
      <form
        method="POST"
        action={routes.items.create.href()}
        mix={on('submit', (event) => {
          let formData = new FormData(event.currentTarget as HTMLFormElement)
          name = (formData.get('name') as string ?? '').trim()
          description = (formData.get('description') as string ?? '').trim()
          let result = validate(name, description)
          if (Object.keys(result).length > 0) {
            event.preventDefault()
            errors = result
            touched = { name: true, description: true }
            handle.update()
          }
        })}
      >
        <div style="margin-bottom: 16px">
          <label style="display: block; margin-bottom: 4px; font-weight: 600">
            Name <span style="color: red">*</span>
          </label>
          <input
            type="text"
            name="name"
            defaultValue={name}
            style={`width: 100%; padding: 8px; border: 1px solid ${touched.name && errors.name ? 'red' : '#ccc'}; border-radius: 4px; box-sizing: border-box`}
            mix={[
              on('input', (event) => {
                name = (event.currentTarget as HTMLInputElement).value
                touched.name = true
                errors = { ...errors, name: validate(name, description).name ?? undefined }
                handle.update()
              }),

            ]}
          />
          {touched.name && errors.name ? (
            <p style="color: red; margin: 4px 0 0; font-size: 0.85em">{errors.name}</p>
          ) : null}
        </div>
        <div style="margin-bottom: 8px">
          <label style="display: block; margin-bottom: 4px; font-weight: 600">Description</label>
          <textarea
            name="description"
            rows={3}
            defaultValue={description}
            style={`width: 100%; padding: 8px; border: 1px solid ${touched.description && errors.description ? 'red' : '#ccc'}; border-radius: 4px; box-sizing: border-box`}
            mix={[
              on('input', (event) => {
                description = (event.currentTarget as HTMLTextAreaElement).value
                errors = { ...errors, description: touched.description ? validate(name, description).description : undefined }
                handle.update()
              }),
              on('blur', (event) => {
                description = (event.currentTarget as HTMLTextAreaElement).value
                touched.description = true
                errors = { ...errors, description: validate(name, description).description }
                handle.update()
              }),
            ]}
          />
          <div style="display: flex; justify-content: space-between; margin-top: 4px">
            {touched.description && errors.description ? (
              <p style="color: red; margin: 0; font-size: 0.85em">{errors.description}</p>
            ) : (
              <span />
            )}
            <span style={`font-size: 0.8em; color: ${description.length > 200 ? 'red' : '#999'}`}>
              {description.length}/200
            </span>
          </div>
        </div>
        <div style="display: flex; gap: 8px; margin-top: 16px">
          <button
            type="submit"
            style="padding: 8px 20px; background: #2dacf9; color: #fff; border: none; border-radius: 4px; cursor: pointer"
            mix={on('click', () => {
              touched = { name: true, description: true }
            })}
          >
            Create
          </button>
          <a href={routes.items.index.href()} style="padding: 8px 16px; color: #555; text-decoration: none">
            Cancel
          </a>
        </div>
      </form>
    )
  },
)
