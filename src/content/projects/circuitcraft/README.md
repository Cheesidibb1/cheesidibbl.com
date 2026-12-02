# Circuitcraft

A app to help users learn PCB and schematic design easier.

## Description

This is an app that helps anyone understand how schematics and pcbs are designed, with challenges, built in grading and AI responses.

## Technologies

- Python
- TypeScript
- Javascript

## Status

experimental

## Year

2026

## Links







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
1. Create a React component in `src/components/demos/circuitcraft-demo.tsx`
2. Update the `demo.component` field in `project.ts` to point to your component
