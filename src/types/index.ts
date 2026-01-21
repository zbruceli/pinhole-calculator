export interface FilmStock {
  name: string;
  exponent: number;
}

export interface PinholeCalculation {
  focalLength: number;
  userPinholeDiameter: number;
  optimalPinholeDiameter: number;
  fStop: number;
}

export interface ExposureCalculation {
  meteredTime: number;
  meteredFStop: number;
  pinholeFStop: number;
  exposureFactor: number;
  calculatedTime: number;
  compensatedTime: number;
  filmStock: FilmStock;
}

export interface CalculatorInputs {
  focalLength: number;
  pinholeDiameter: number;
  meteredTime: number;
  meteredFStop: number;
  selectedFilm: string;
}
