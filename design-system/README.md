# Cupertino Kit

An Apple-flavored design system for a **React Native + Tauri** app. One set of
tokens and components renders on iOS, Android, the browser (React Native for Web),
and the desktop (the same web build loaded by Tauri).

It is distilled from the design skills in
[`../claude-code-apple-skills-main/skills/design/`](../claude-code-apple-skills-main/skills/design/) —
those skills target native SwiftUI; this package carries the same **design
decisions** into cross-platform code.

---

## What's here

```
design-system/
├── tokens/
│   ├── colors.ts       Semantic + system palette (HIG → Color), light & dark
│   ├── typography.ts   Dynamic Type text styles, SF family, dynamic-type scale
│   ├── layout.ts       4pt spacing grid, continuous-corner radii, 44pt hit target
│   ├── materials.ts    Liquid Glass — navigation-layer blur, Regular vs Clear
│   ├── motion.ts       Gen-3 springs (smooth/snappy/bouncy), curves, reduce-motion
│   └── index.ts        themeFor(scheme) → the object useTheme() returns
├── components/
│   ├── ThemeProvider.tsx   <ThemeProvider> + useTheme()
│   ├── Text.tsx            <Text variant="largeTitle">, <SectionLabel>
│   ├── GlassView.tsx       Liquid Glass surface (expo-blur native / backdrop-filter web)
│   ├── Button.tsx          filled / tinted / gray / plain, spring press
│   ├── Card.tsx            elevated / grouped content container
│   ├── ListSection.tsx     iOS grouped list — <ListSection> + <ListRow>
│   ├── NavBar.tsx          collapsing large-title bar with scroll edge effect
│   ├── Toggle.tsx          iOS switch
│   └── index.ts
├── index.ts
└── preview/index.html     Standalone visual reference — open in any browser, no build
```

**`preview/index.html` needs no tooling** — double-click it to see the whole system
(color, type scale, materials, components, motion) in light and dark. It mirrors
the token values exactly.

---

## Mapping back to the apple-skills source

| This package | Built from | Key rules carried over |
|---|---|---|
| `tokens/colors.ts` | HIG → Color | Semantic names in UI code, not hexes. Tint only primary actions. |
| `tokens/typography.ts` | `skills/design/typography` | 2–3 text styles + emphasized variant before new fonts. Never hardcode `fontSize`. Wrap, don't truncate. |
| `tokens/materials.ts` + `GlassView` | `skills/design/liquid-glass` | Glass = navigation layer only. Never glass on glass. One variant (Regular *or* Clear) per interface. Scroll edge effect only where a floating element exists. |
| `tokens/motion.ts` + `Button`/`Toggle` | `skills/design/animation-patterns` | Springs for interaction, curves for fades. ≤ 0.5s for UI feedback. Reduce-Motion path required. Gen-3 `{duration, bounce}` params — never mixed generations. |
| `ListSection` / `Card` | HIG → Layout, Materials | Content layer stays opaque. Inset separators. Concentric corners on nested containers. |
| `NavBar` | `liquid-glass` + HIG navigation | Large title collapses to inline; chrome + hairline fade in on scroll. |

For icons, see `skills/design/sf-symbols`. SF Symbols are Apple-only — on iOS use
`expo-symbols`; provide a matching line-icon set (similar weight/metrics) for
Android and web. An `<Icon>` abstraction is the intended next component.

---

## Install (once Node.js is set up)

```bash
# peer deps the components import
npx expo install react-native-reanimated react-native-safe-area-context expo-blur
# expo-symbols later, for the Icon component
```

`react-native-reanimated` also needs its Babel plugin — add to `babel.config.js`:

```js
plugins: ['react-native-reanimated/plugin'], // must be last
```

For **React Native for Web / Tauri**, `expo-blur` no-ops gracefully; `GlassView`
switches to CSS `backdrop-filter` automatically (see the `Platform.OS === 'web'`
branch).

---

## Usage

```tsx
import { ThemeProvider } from './design-system';

export default function App() {
  return (
    <ThemeProvider>{/* omit `scheme` to follow the OS */}
      <RootNavigator />
    </ThemeProvider>
  );
}
```

```tsx
import { useTheme, Text, Button, Card, ListSection, ListRow, Toggle } from './design-system';

function SettingsScreen() {
  const t = useTheme();
  const [haptics, setHaptics] = useState(true);

  return (
    <View style={{ flex: 1, backgroundColor: t.color.groupedBackground, paddingTop: t.spacing.xxl, gap: t.spacing.xl }}>
      <Text variant="largeTitle" emphasized style={{ marginHorizontal: t.spacing.lg }}>Settings</Text>

      <ListSection header="General" footer="Applies across every screen.">
        <ListRow title="Appearance" value="Automatic" onPress={() => {}} />
        <ListRow title="Haptics" accessory={<Toggle value={haptics} onValueChange={setHaptics} />} />
      </ListSection>

      <Card style={{ marginHorizontal: t.spacing.lg }}>
        <Text variant="headline" emphasized>Storage</Text>
        <Text variant="footnote" color="secondaryLabel">12.4 GB of 64 GB used</Text>
      </Card>

      <Button title="Sign Out" role="tinted" destructive fullWidth
        style={{ marginHorizontal: t.spacing.lg }} onPress={() => {}} />
    </View>
  );
}
```

### Rules baked in — don't fight them

- **`<Text>` always takes a `variant`**, never a raw `fontSize`. Emphasis is `emphasized`, not a size bump.
- **`<GlassView>` is for bars and floating controls only.** Don't wrap rows/cards; don't nest it.
- **One accent action per screen.** Everything else: `tinted` / `gray` / `plain`.
- **Pick one glass variant** (`regular` *or* `clear`) for the whole app.
- **Test at large Dynamic Type** — multiply `tokens/typography` sizes by `dynamicTypeScale.ax1+` and switch row layouts to vertical.

---

## Notes / TODO

- These are source files; nothing is compiled yet (Node.js not installed on this machine).
- `letterSpacing` in `typography.ts` approximates SF's optical tracking — tune against a real device.
- Continuous corners use plain `border-radius`; add a superellipse mask for pixel fidelity.
- Next components: `Icon` (SF Symbols + fallback), `SegmentedControl`, `TabBar`, `Sheet`.
