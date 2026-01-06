export type Coffee = {
  id: number | string;
  name: string;
  image: string;
  price: string;
  rating?: number | null;
  votes?: number | null;
  popular?: boolean;
  available?: boolean;
};
