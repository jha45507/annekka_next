# Custom Popover Component

A fully-featured, customizable Popover component built with TypeScript and Tailwind CSS v4, inspired by Material Tailwind.

## Features

- ✅ **TypeScript Support** - Full type safety
- ✅ **12 Placement Options** - Top, bottom, left, right with start/end variants
- ✅ **Smart Positioning** - Auto-adjusts to viewport boundaries
- ✅ **Dismiss Handlers** - ESC key and outside click support
- ✅ **Portal Rendering** - Renders outside DOM hierarchy to avoid z-index issues
- ✅ **Smooth Animations** - Built-in fade and scale transitions
- ✅ **Customizable Styling** - Full Tailwind CSS support
- ✅ **Accessible** - Keyboard navigation support

## Installation

Copy the `Popover.tsx` file to your project and ensure you have the following dependencies:

```bash
npm install react react-dom
npm install -D tailwindcss typescript @types/react @types/react-dom
```

## Basic Usage

```tsx
import { Popover, PopoverHandler, PopoverContent } from './Popover';

function App() {
  return (
    <Popover placement="bottom">
      <PopoverHandler>
        <button>Click me</button>
      </PopoverHandler>
      <PopoverContent className="p-4">
        <p>Popover content here</p>
      </PopoverContent>
    </Popover>
  );
}
```

## API Reference

### Popover Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | - | **Required.** Must contain PopoverHandler and PopoverContent |
| `placement` | `Placement` | `'bottom'` | Position of the popover relative to the trigger |
| `offset` | `number` | `8` | Distance (in pixels) between trigger and popover |
| `dismiss` | `DismissOptions` | See below | Controls how the popover can be dismissed |
| `animate` | `AnimateOptions` | - | Custom animation classes (optional) |

#### Placement Options

```typescript
type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';
```

#### Dismiss Options

```typescript
dismiss={{
  enabled: true,        // Enable/disable all dismiss handlers
  escapeKey: true,      // Close on ESC key press
  outsidePress: true,   // Close when clicking outside
}}
```

### PopoverHandler Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactElement` | - | **Required.** A single React element (typically a button) |

**Note:** The child element must be able to accept a `ref` and `onClick` prop.

### PopoverContent Props

Extends all standard HTML div attributes (`HTMLAttributes<HTMLDivElement>`).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | - | **Required.** Content to display in the popover |
| `className` | `string` | `''` | Additional Tailwind classes for styling |

## Examples

### Different Placements

```tsx
// Bottom placement (default)
<Popover placement="bottom">
  <PopoverHandler>
    <button>Bottom</button>
  </PopoverHandler>
  <PopoverContent className="p-4">
    <p>Content appears below</p>
  </PopoverContent>
</Popover>

// Top with start alignment
<Popover placement="top-start">
  <PopoverHandler>
    <button>Top Start</button>
  </PopoverHandler>
  <PopoverContent className="p-4">
    <p>Content appears above, aligned to the start</p>
  </PopoverContent>
</Popover>
```

### Rich Content Menu

```tsx
<Popover placement="bottom-start">
  <PopoverHandler>
    <button className="px-4 py-2 bg-blue-600 text-white rounded">
      User Menu
    </button>
  </PopoverHandler>
  <PopoverContent className="p-0 w-56">
    <div className="p-4 border-b">
      <h3 className="font-semibold">John Doe</h3>
      <p className="text-sm text-gray-500">john@example.com</p>
    </div>
    <div className="p-2">
      <button className="w-full px-3 py-2 text-left hover:bg-gray-100 rounded">
        Profile
      </button>
      <button className="w-full px-3 py-2 text-left hover:bg-gray-100 rounded">
        Settings
      </button>
      <button className="w-full px-3 py-2 text-left text-red-600 hover:bg-red-50 rounded">
        Sign Out
      </button>
    </div>
  </PopoverContent>
</Popover>
```

### Custom Dismiss Behavior

```tsx
// Only close with ESC, not outside clicks
<Popover
  placement="right"
  dismiss={{
    enabled: true,
    escapeKey: true,
    outsidePress: false,
  }}
>
  <PopoverHandler>
    <button>Press ESC to close</button>
  </PopoverHandler>
  <PopoverContent className="p-4">
    <p>Click outside won't close this</p>
  </PopoverContent>
</Popover>
```

### Custom Styling

```tsx
<Popover placement="bottom">
  <PopoverHandler>
    <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full">
      Styled Button
    </button>
  </PopoverHandler>
  <PopoverContent className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-purple-200 rounded-xl shadow-2xl">
    <h3 className="text-lg font-bold text-purple-900 mb-2">
      Custom Styled Popover
    </h3>
    <p className="text-purple-700">
      You can fully customize the appearance with Tailwind classes
    </p>
  </PopoverContent>
</Popover>
```

### With Custom Offset

```tsx
<Popover placement="top" offset={20}>
  <PopoverHandler>
    <button>Large Gap</button>
  </PopoverHandler>
  <PopoverContent className="p-4">
    <p>20px gap from trigger</p>
  </PopoverContent>
</Popover>
```

## Features Explained

### Smart Positioning

The popover automatically adjusts its position if it would go outside the viewport:

- Shifts horizontally if too close to left/right edge
- Shifts vertically if too close to top/bottom edge
- Maintains the specified offset from boundaries

### Portal Rendering

Content is rendered as a direct child of `document.body` using React Portal, which:

- Prevents z-index issues with parent containers
- Ensures popover appears above all other content
- Avoids overflow: hidden conflicts

### Animation

Built-in smooth transitions:
- Fade in/out with opacity
- Scale effect (95% to 100%)
- 200ms duration with ease-in-out timing

## TypeScript Support

The component is fully typed. Import types if needed:

```tsx
import type { Placement } from './Popover';

const placement: Placement = 'bottom-start';
```

## Tailwind Configuration

Ensure your Tailwind config includes these utilities:

```js
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      zIndex: {
        '50': '50',
      },
    },
  },
}
```

## Browser Support

- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge (latest versions)
- Requires React 16.8+ (hooks)

## Common Patterns

### Dropdown Menu

```tsx
<Popover placement="bottom-end">
  <PopoverHandler>
    <button>⋮</button>
  </PopoverHandler>
  <PopoverContent className="p-1 w-40">
    <button className="w-full px-3 py-2 text-left hover:bg-gray-100">Edit</button>
    <button className="w-full px-3 py-2 text-left hover:bg-gray-100">Delete</button>
  </PopoverContent>
</Popover>
```

### Info Tooltip

```tsx
<Popover placement="top">
  <PopoverHandler>
    <button className="text-gray-400 hover:text-gray-600">ⓘ</button>
  </PopoverHandler>
  <PopoverContent className="p-3 max-w-xs">
    <p className="text-sm">Helpful information goes here</p>
  </PopoverContent>
</Popover>
```

## License

MIT

## Credits

Inspired by Material Tailwind's Popover component.