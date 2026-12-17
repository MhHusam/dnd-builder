# Drag-and-Drop Page Builder

page builder built with React, TypeScript and Vite. Add blocks from the palette, drag them to reorder, edit them in the properties panel, and save or load the layout as JSON.

## Run

```bash
npm install
npm run dev
```


## Features

- Add blocks (text, image, button, container) by dragging or clicking.
- Reorder by dragging the ⠿ handle (keyboard dragging works too).
- Edit text, URL, font size, colours and alignment, with live preview.
- Delete with the button or the `Delete` key. `Esc` deselects.
- Autosaves to localStorage. Export and import the layout as JSON.
- Responsive layout.


## Performance

- Components use `React.memo`. Block content is memoized, so dragging doesn't re-render the other blocks.
- Handlers are wrapped in `useCallback` and depend only on `dispatch`.
- Updates replace only the changed block.
- Saving to localStorage is debounced.
- measure by web-vits and profiler and lighthouse tools 

## Security

- User text is rendered as React text, with no `dangerouslySetInnerHTML`.
- Only `http(s)` URLs are accepted, colours must be hex, and font size is clamped.
- Imported JSON is checked for size and shape, unknown blocks are dropped and every prop is re-validated.
- Export contains only layout data. There are no secrets in the code.
 
