# Pinhole Calculator

A photography tool for calculating pinhole camera parameters.

## Project Overview

This app helps photographers design and use pinhole cameras by calculating:
- F-stop values based on user-input pinhole diameter and focal length
- Exposure time adjustments
- Film reciprocity failure compensation
- Optimal pinhole diameter (informational, based on focal length)

## User Inputs

- **Focal Length (mm)**: The distance from pinhole to film/sensor
- **Pinhole Diameter (mm)**: The actual diameter of the pinhole being used
- **Metered Time**: Exposure time from light meter (using standard shutter speeds)
- **Metered F-Stop**: F-stop used by light meter (using standard aperture values)
- **Film Stock**: Selected film for reciprocity compensation

## Calculated Outputs

- **Optimal Pinhole Diameter**: Recommended diameter for sharpest image (informational only)
- **F-Stop**: Calculated from user's actual pinhole diameter and focal length
- **Exposure Factor**: Ratio to convert metered exposure to pinhole exposure
- **Final Exposure Time**: With reciprocity compensation applied

## Photographic Conventions

### Standard Shutter Speeds
- **Less than 1 second**: Display as fractions (1/8000, 1/4000, 1/2000, 1/1000, 1/500, 1/250, 1/125, 1/60, 1/30, 1/15, 1/8, 1/4, 1/2)
- **1 second or more**: Display as whole seconds (1s, 2s, 4s, 8s, 15s, 30s, 1m, 2m, etc.)

### Standard Aperture Values (F-Stops)
Full stops: f/1.4, f/2, f/2.8, f/4, f/5.6, f/8, f/11, f/16, f/22, f/32, f/45, f/64

The app uses standard photographic f-stop values for the metered aperture input to match what photographers see on their light meters and cameras.

## Tech Stack

- **Framework**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Testing**: Vitest

## Project Structure

```
pinhole/
├── src/
│   ├── components/     # React components
│   ├── utils/          # Calculation logic
│   ├── types/          # TypeScript types
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── public/             # Static assets
├── index.html          # HTML template
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Key Formulas

### Optimal Pinhole Diameter
```
d = 1.9 * sqrt(f * λ)
```
Where:
- d = pinhole diameter (mm)
- f = focal length (mm)
- λ = wavelength of light (typically 0.00055mm for green light)

### F-Stop Calculation
```
f-stop = f / d
```
Where:
- f = focal length (mm)
- d = pinhole diameter (mm)

### Exposure Factor
```
exposure_factor = (pinhole_f-stop / meter_f-stop)²
```

### Film Reciprocity Compensation
Film reciprocity failure occurs when film doesn't respond linearly to light at long exposures (typically >1 second). The compensated exposure time is calculated using:

```
adjusted_time = metered_time^p
```
Where:
- adjusted_time = compensated exposure time (seconds)
- metered_time = calculated exposure time before compensation (seconds)
- p = Schwarzschild exponent (film-specific, typically 1.2 to 1.5)

#### Common Film Reciprocity Values

| Film Stock | Exponent (p) |
|------------|--------------|
| Ilford HP5+ | 1.31 |
| Ilford FP4+ | 1.26 |
| Ilford Delta 100 | 1.26 |
| Kodak Tri-X | 1.33 |
| Kodak Portra 160 | 1.30 |
| Kodak Portra 400 | 1.30 |
| Kodak Ektar 100 | 1.30 |
| Fuji Acros 100 II | 1.10 |
| Fomapan 100 | 1.35 |

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run test         # Run tests
npm run lint         # Lint code
```

## Code Standards

- Use functional React components with hooks
- Keep calculation logic in separate utility functions for testability
- Use TypeScript strict mode
- Follow React best practices for state management
- Write unit tests for all calculation functions
