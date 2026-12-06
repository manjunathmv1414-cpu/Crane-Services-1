import infrastructureCraneImg from '../assets/images/infrastructure_bridge_crane_1795416151136.jpg';
import machineryLiftImg from '../assets/images/industrial_machinery_lift_1795416152805.jpg';
import structuralSteelImg from '../assets/images/structural_steel_erection_1795416156867.jpg';
import warehouseHandlingImg from '../assets/images/warehouse_equipment_handling_1795416152122.jpg';

export const MEDIA = {
  infrastructureCrane: infrastructureCraneImg,
  machineryLift: machineryLiftImg,
  structuralSteel: structuralSteelImg,
  warehouseHandling: warehouseHandlingImg,
} as const;

export const COMPANY_INFO = {
  brandShort: 'KRONVEX',
  brandFull: 'Kronvex Heavy Lifting & Crane Rental',
  phoneDisplay: '+1 (800) 555-0194',
  phoneHref: 'tel:+18005550194',
  email: 'enquiries@kronvexlifting.example',
  address: '[Business Operating Yard & Dispatch Address — Updated Upon Launch]',
  hours: 'Project Dispatch & Coordination: Mon–Sat, 06:00–19:00 [Confirm Operational Hours]',
} as const;
