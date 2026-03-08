export type Category = {
  id: string;
  name: string;
  slug: string;
  displayOrder: number;
  active: boolean;
};

export type TryOnConfig = {
  landmarkPreset: "standard" | "sport" | "kids";
  scale: number;
  xOffset: number;
  yOffset: number;
  rotationOffset: number;
  smoothing: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categoryId: string;
  price: number;
  currency: string;
  imageFront: string;
  imageSide: string;
  imageThumb: string;
  stock: number;
  published: boolean;
  tryOnConfig: TryOnConfig;
};
