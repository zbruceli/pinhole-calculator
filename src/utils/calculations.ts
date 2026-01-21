import type { FilmStock, PinholeCalculation, ExposureCalculation } from '../types';

// Wavelength of green light in mm
const LIGHT_WAVELENGTH = 0.00055;

// Constant for optimal pinhole calculation (commonly 1.9)
const PINHOLE_CONSTANT = 1.9;

/**
 * Standard photographic shutter speeds (in seconds)
 */
export const SHUTTER_SPEEDS: number[] = [
  1/8000, 1/4000, 1/2000, 1/1000, 1/500, 1/250, 1/125, 1/60, 1/30, 1/15, 1/8, 1/4, 1/2,
  1, 2, 4, 8, 15, 30
];

/**
 * Standard photographic f-stops
 */
export const F_STOPS: number[] = [
  1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22, 32, 45, 64
];

/**
 * Film stocks with their reciprocity exponents
 */
export const FILM_STOCKS: FilmStock[] = [
  { name: 'Ilford HP5+', exponent: 1.31 },
  { name: 'Ilford FP4+', exponent: 1.26 },
  { name: 'Ilford Delta 100', exponent: 1.26 },
  { name: 'Kodak Tri-X', exponent: 1.33 },
  { name: 'Kodak Portra 160', exponent: 1.30 },
  { name: 'Kodak Portra 400', exponent: 1.30 },
  { name: 'Kodak Ektar 100', exponent: 1.30 },
  { name: 'Fuji Acros 100 II', exponent: 1.10 },
  { name: 'Fomapan 100', exponent: 1.35 },
  { name: 'No Compensation', exponent: 1.0 },
];

/**
 * Calculate optimal pinhole diameter based on focal length
 * Formula: d = 1.9 * sqrt(f * λ)
 */
export function calculatePinholeDiameter(focalLength: number): number {
  return PINHOLE_CONSTANT * Math.sqrt(focalLength * LIGHT_WAVELENGTH);
}

/**
 * Calculate f-stop from focal length and pinhole diameter
 * Formula: f-stop = f / d
 */
export function calculateFStop(focalLength: number, pinholeDiameter: number): number {
  if (pinholeDiameter === 0) return 0;
  return focalLength / pinholeDiameter;
}

/**
 * Calculate exposure factor between pinhole f-stop and metered f-stop
 * Formula: exposure_factor = (pinhole_f-stop / meter_f-stop)²
 */
export function calculateExposureFactor(pinholeFStop: number, meteredFStop: number): number {
  if (meteredFStop === 0) return 0;
  return Math.pow(pinholeFStop / meteredFStop, 2);
}

/**
 * Calculate compensated exposure time for film reciprocity failure
 * Formula: adjusted_time = metered_time^p
 */
export function calculateReciprocityCompensation(time: number, exponent: number): number {
  if (time <= 1) return time;
  return Math.pow(time, exponent);
}

/**
 * Standard fractional shutter speed denominators for display
 */
const STANDARD_FRACTIONS = [8000, 4000, 2000, 1000, 500, 250, 125, 60, 30, 15, 8, 4, 2];

/**
 * Find the nearest standard fraction denominator for a shutter speed
 */
function findNearestFraction(seconds: number): number {
  const denominator = 1 / seconds;
  let nearest = STANDARD_FRACTIONS[0];
  let minDiff = Math.abs(denominator - nearest);

  for (const frac of STANDARD_FRACTIONS) {
    const diff = Math.abs(denominator - frac);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = frac;
    }
  }
  return nearest;
}

/**
 * Format time using photographic conventions:
 * - Less than 1 second: fractional (1/125, 1/60, 1/30, etc.)
 * - 1 second or more: whole seconds or minutes
 */
export function formatTime(seconds: number): string {
  if (seconds < 0.4) {
    // Use fractional display for speeds faster than ~1/2 second
    const denominator = findNearestFraction(seconds);
    return `1/${denominator}s`;
  } else if (seconds < 1) {
    // For speeds between 1/2 and 1 second, show as fraction or decimal
    const denominator = Math.round(1 / seconds);
    if (denominator <= 2) {
      return `1/${denominator}s`;
    }
    return `${seconds.toFixed(1)}s`;
  } else if (seconds < 60) {
    // Show as whole or decimal seconds
    if (seconds === Math.floor(seconds)) {
      return `${Math.floor(seconds)}s`;
    }
    return `${seconds.toFixed(1)}s`;
  } else if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    if (remainingSeconds === 0) {
      return `${minutes}m`;
    }
    return `${minutes}m ${remainingSeconds}s`;
  } else {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.round((seconds % 3600) / 60);
    if (minutes === 0) {
      return `${hours}h`;
    }
    return `${hours}h ${minutes}m`;
  }
}

/**
 * Format f-stop value for display
 */
export function formatFStop(fStop: number): string {
  if (fStop < 10) {
    return `f/${fStop.toFixed(1)}`;
  }
  return `f/${Math.round(fStop)}`;
}

/**
 * Calculate all pinhole parameters
 * Uses user-provided pinhole diameter for f-stop calculation
 * Optimal pinhole diameter is informational only
 */
export function calculatePinholeParams(focalLength: number, userPinholeDiameter: number): PinholeCalculation {
  const optimalPinholeDiameter = calculatePinholeDiameter(focalLength);
  const fStop = calculateFStop(focalLength, userPinholeDiameter);

  return {
    focalLength,
    userPinholeDiameter,
    optimalPinholeDiameter,
    fStop,
  };
}

/**
 * Calculate full exposure with reciprocity compensation
 */
export function calculateExposure(
  meteredTime: number,
  meteredFStop: number,
  pinholeFStop: number,
  filmStock: FilmStock
): ExposureCalculation {
  const exposureFactor = calculateExposureFactor(pinholeFStop, meteredFStop);
  const calculatedTime = meteredTime * exposureFactor;
  const compensatedTime = calculateReciprocityCompensation(calculatedTime, filmStock.exponent);

  return {
    meteredTime,
    meteredFStop,
    pinholeFStop,
    exposureFactor,
    calculatedTime,
    compensatedTime,
    filmStock,
  };
}
