export type FrameCategory = "premium" | "everyday" | "sport" | "kids";

export type FrameProduct = {
  id: string;
  name: string;
  category: FrameCategory;
  price: number;
  image: string;
};

export const frameCategories: { id: FrameCategory; label: string }[] = [
  { id: "premium", label: "Premium" },
  { id: "everyday", label: "Everyday" },
  { id: "sport", label: "Sport" },
  { id: "kids", label: "Kids" },
];

export const frameCatalog: FrameProduct[] = [
  {
    id: "frm-a01",
    name: "Orbit Noir",
    category: "premium",
    price: 220,
    image: "/frames/orbit-noir.svg",
  },
  {
    id: "frm-a02",
    name: "Halo Chrome",
    category: "premium",
    price: 240,
    image: "/frames/halo-chrome.svg",
  },
  {
    id: "frm-b01",
    name: "Metro Line",
    category: "everyday",
    price: 145,
    image: "/frames/metro-line.svg",
  },
  {
    id: "frm-b02",
    name: "Slate Loop",
    category: "everyday",
    price: 130,
    image: "/frames/slate-loop.svg",
  },
  {
    id: "frm-c01",
    name: "Aero Shield",
    category: "sport",
    price: 180,
    image: "/frames/aero-shield.svg",
  },
  { id: "frm-d01", name: "Mini Arc", category: "kids", price: 95, image: "/frames/mini-arc.svg" },
];
