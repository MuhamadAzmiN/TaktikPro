# TaktikPro DESIGN.md

Monochrome football management interface inspired by Football Manager and the user-provided TaktikPro reference layout.

## Color Palette

- **Sidebar**: `#050505` (with `#FFFFFF` active rounded pill and `#111111` active text/icon)
- **Main Background**: `#F5F5F5`
- **Panel Surface**: `#FFFFFF`
- **Muted Surface**: `#F8F8F8`
- **Primary Ink**: `#111111` (~18.9:1 on `#FFFFFF`)
- **Secondary Ink on Gray**: `#595959` (6.42:1 on `#F5F5F5`, WCAG AA pass)
- **Muted Ink on White**: `#737373` (4.74:1 on `#FFFFFF`, WCAG AA pass)
- **Sidebar Muted Text**: `#A3A3A3` (8.08:1 on `#050505`, WCAG AA pass)
- **Borders**: `#E5E5E5`

## Rules

- Pure monochrome black, white, and neutral grays across the app shell and dashboard.
- No colorful gradients, glassmorphism, or decorative glows.
- Subtle rounded corners (`rounded-lg`, `rounded-xl`), crisp `1px solid #E5E5E5` borders, flat elevation.
- Tabular numerals (`tabular-nums`) for scores, jersey numbers, dates, win rates, and stats.
- All interactive controls perform real actions; zero em dashes (`—`) in UI copy.
