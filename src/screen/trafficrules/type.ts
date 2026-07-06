export interface imagesProps {
  images: { url: string; altText?: string; mediaKey: string }[];
}

export interface Section {
  title: string;
  description: string;
  points: string[];
  buttonText: string;
  buttonLink: string;
}

export interface SafetyBlock {
  title: string;
  subtitle: string;
  tips: string[];
}

export interface Helpline {
  service: string;
  number: string;
  details: string;
  color: string;
}

export type TrafficSignal = {
  id: number;
  name: string;
  image: string;
  description: string;
};

export type GuardSignal = {
  id: number;
  image: string;
  description: string;
};

export type Penalty = {
  offence: string;
  penalty: string;
};
