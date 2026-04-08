export interface Property {
  _id: string;
  title: string;
  description: string;
  location: string;

  rent?: number;
  

  bedrooms?: number;
  bathrooms?: number;

  amenities?: string[];
  images?: string[];

  available?: boolean;

  owner?: {
    _id: string;
    name: string;
    email: string;
  };
}