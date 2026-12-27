import heroHomeSpaImg from '../assets/images/hero_home_spa_1798332158368.jpg';
import bodyMassageImg from '../assets/images/service_body_massage_1798332159994.jpg';
import massageLulurImg from '../assets/images/service_massage_lulur_1798332159361.jpg';
import totokWajahImg from '../assets/images/service_totok_wajah_1798332160624.jpg';
import deepTissueImg from '../assets/images/service_deep_tissue_1798332160045.jpg';
import swedishMassageImg from '../assets/images/service_swedish_massage_1798332159728.jpg';
import { SERVICE_SPECS, type ServiceSpec } from '../utils/booking';

export interface ServiceItem extends ServiceSpec {
  image: string;
}

const IMAGE_MAP: Record<string, string> = {
  'body-massage': bodyMassageImg,
  'massage-lulur': massageLulurImg,
  'massage-totok-wajah': totokWajahImg,
  'deep-tissue-massage': deepTissueImg,
  'swedish-massage': swedishMassageImg,
};

export const HERO_IMAGE = heroHomeSpaImg;

export const SERVICES: ServiceItem[] = SERVICE_SPECS.map((spec) => ({
  ...spec,
  image: IMAGE_MAP[spec.id] ?? bodyMassageImg,
}));
