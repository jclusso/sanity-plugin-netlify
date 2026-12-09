import type { ComponentProps, ComponentType } from 'react'
import { FormField as StudioFormField } from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

type StudioFormFieldProps = ComponentProps<typeof StudioFormField>

// Studio types `path` as required, but renders the field without one outside a document form.
export const FormField = StudioFormField as ComponentType<
  Omit<StudioFormFieldProps, 'path'> &
    Partial<Pick<StudioFormFieldProps, 'path'>>
>
