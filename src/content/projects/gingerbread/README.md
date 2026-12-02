# Gingerbread Generator

A generator to assist in creating gingerbread houses

## Description

This app takes an address, 3d model, or a custom generated house and generates instructions, recepies, and even 3d printable cookie cutters.

## Technologies

- Vite
- TypeScript
- Node.js

## Status

active

## Year

2026

## Links

- GitHub: https://github.com/Cheesidibb1/gingerbread-maker
- Demo: gingerbread.cheesidibbl.com
- Website: gingerbread.cheesidibbl.com

- Uptime Kuma: http://192.168.0.25:3001/dashboard/5

## Images

Add your project images to the `images/` directory:
- `thumbnail.png` - Main thumbnail for the project card
- Additional screenshots for the gallery

## World Configuration

The project is configured to appear in the 3D world. Adjust the `world` configuration in `project.ts`:
- `position`: [x, y, z] coordinates in the world
- `scale`: Size of the project node
- `visualType`: Visual style (cube, orb, planet, machine, terminal)

## Demo Component

To add an interactive demo:
1. Create a React component in `src/components/demos/gingerbread-demo.tsx`
2. Update the `demo.component` field in `project.ts` to point to your component
