import { useState, useMemo } from 'react';
import { InputField } from './components/InputField';
import { FilmSelector } from './components/FilmSelector';
import { ShutterSpeedSelector } from './components/ShutterSpeedSelector';
import { FStopSelector } from './components/FStopSelector';
import { PinholeResults } from './components/PinholeResults';
import { ExposureResults } from './components/ExposureResults';
import {
  calculatePinholeParams,
  calculateExposure,
  FILM_STOCKS,
  SHUTTER_SPEEDS,
  F_STOPS,
} from './utils/calculations';

function App() {
  const [focalLength, setFocalLength] = useState(50);
  const [pinholeDiameter, setPinholeDiameter] = useState(0.3);
  const [meteredTime, setMeteredTime] = useState(SHUTTER_SPEEDS[6]); // 1/125s
  const [meteredFStop, setMeteredFStop] = useState(F_STOPS[5]); // f/8
  const [selectedFilm, setSelectedFilm] = useState(FILM_STOCKS[0].name);

  const pinholeParams = useMemo(
    () => calculatePinholeParams(focalLength, pinholeDiameter),
    [focalLength, pinholeDiameter]
  );

  const filmStock = useMemo(
    () => FILM_STOCKS.find((f) => f.name === selectedFilm) || FILM_STOCKS[0],
    [selectedFilm]
  );

  const exposureCalc = useMemo(
    () =>
      calculateExposure(meteredTime, meteredFStop, pinholeParams.fStop, filmStock),
    [meteredTime, meteredFStop, pinholeParams.fStop, filmStock]
  );

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-xl mx-auto">
        <header className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-stone-900 mb-1">
            Pinhole Calculator
          </h1>
          <p className="text-sm text-stone-500">
            Exposure and aperture calculations for pinhole photography
          </p>
        </header>

        <div className="space-y-6 sm:space-y-8">
          <section>
            <h2 className="text-xs font-medium uppercase tracking-wider text-stone-400 mb-3 sm:mb-4">
              Camera
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <InputField
                label="Focal Length"
                value={focalLength}
                onChange={setFocalLength}
                unit="mm"
                min={10}
                max={500}
                step={5}
              />
              <InputField
                label="Pinhole Diameter"
                value={pinholeDiameter}
                onChange={setPinholeDiameter}
                unit="mm"
                min={0.1}
                max={2}
                step={0.01}
              />
            </div>
          </section>

          <PinholeResults calculation={pinholeParams} />

          <section>
            <h2 className="text-xs font-medium uppercase tracking-wider text-stone-400 mb-3 sm:mb-4">
              Light Meter Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <ShutterSpeedSelector
                value={meteredTime}
                onChange={setMeteredTime}
              />
              <FStopSelector
                value={meteredFStop}
                onChange={setMeteredFStop}
              />
            </div>
            <div className="mt-3 sm:mt-4">
              <FilmSelector
                selectedFilm={selectedFilm}
                onChange={setSelectedFilm}
              />
            </div>
          </section>

          <ExposureResults calculation={exposureCalc} />

          <footer className="pt-8 border-t border-stone-200">
            <p className="text-xs text-stone-400 leading-relaxed">
              Optimal diameter: d = 1.9 × √(f × λ), λ = 0.00055mm
              <br />
              Reciprocity: t<sub>adj</sub> = t<sup>p</sup>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
