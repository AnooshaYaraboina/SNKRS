import { Link as RouterLink, type LinkProps } from 'react-router'

/** Every internal link takes part in the page transition. */
export function Link(props: LinkProps) {
  return <RouterLink viewTransition {...props} />
}
