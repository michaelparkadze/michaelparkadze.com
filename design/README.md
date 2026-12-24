# Design

Elyx designs for the site. `elyx.json` at the repository root holds the
settings, so a design can use anything in the repository.

| Folder        | What goes there                                            |
| ------------- | ---------------------------------------------------------- |
| `tokens/`     | Colours, lengths and type sizes, one kind per file.        |
| `components/` | Small reusable pieces.                                     |
| `blocks/`     | Larger sections made of components.                        |
| `screens/`    | Whole pages, one file each.                                |
| `assets/`     | Images added while designing.                              |
| `fonts/`      | Font files the designs use.                                |

The site's own React components are listed under Code in the Insert window. They
render with the stylesheet `pnpm dev` compiles into `.next`, so run it, and open
the home page once, after a fresh clone.
