export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Product = {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  imageThumb: string;
};
