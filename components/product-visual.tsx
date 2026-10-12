import type { CSSProperties } from 'react';
import { funkoProducts } from '@/lib/funko-products';

const imagePanels: Record<string, [number, string]> = {
  koptelefoon: [1, 'left top'],
  airfryer: [1, 'right top'],
  smartwatch: [1, 'left bottom'],
  steelstofzuiger: [1, 'right bottom'],
  espresso: [2, 'left top'],
  tandenborstel: [2, 'right top'],
  speaker: [2, 'left bottom'],
  boormachine: [2, 'right bottom'],
  robotstofzuiger: [3, 'left top'],
  blender: [3, 'right top'],
  haardroger: [3, 'left bottom'],
  fitnesstracker: [3, 'right bottom'],
  hogedrukreiniger: [4, 'left top'],
  yogamat: [4, 'right top'],
  laptopstandaard: [5, 'left top'],
  luchtreiniger: [5, 'right top'],
  waterkoker: [5, 'left bottom'],
  scheerapparaat: [5, 'right bottom'],
  solarlampen: [6, 'left top'],
  dumbbells: [6, 'right top'],
  oplaadstation: [6, 'left bottom'],
  rijstkoker: [6, 'right bottom'],
};

export function ProductVisual({ id, name }: { id: string; name: string }) {
  const [sheet, position] = imagePanels[id] || [1, 'left top'];
  const funkoImage = funkoProducts[id]?.image;
  const style: CSSProperties = {
    backgroundImage: funkoImage
      ? `url('${funkoImage}')`
      : `url('/products/sheet-${sheet}.webp')`,
    backgroundPosition: funkoImage ? 'center' : position,
    backgroundSize: funkoImage ? 'contain' : undefined,
  };
  return (
    <span
      className="product-visual"
      role="img"
      aria-label={`${funkoImage ? 'Productfoto' : 'Illustratie'} van ${name}`}
      style={style}
    />
  );
}
