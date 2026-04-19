import { swatch, fileIcon, ai, logoShirt, stylishShirt, mouse, poloShirt, mug, diary } from "../assets";

export const EditorTabs = [
  {
    name: "colorpicker",
    icon: swatch,
    helperText: "Color",
  },
  {
    name: "filepicker",
    icon: fileIcon,
    helperText: "File",
  },
  {
    name: "aipicker",
    icon: ai,
    helperText: "AI",
  },
  {
    name: "mouseMovement",
    icon: mouse,
    helperText: "Mouse",
  }
];

export const FilterTabs = [
  {
    name: "logoShirt",
    icon: logoShirt,
    helperText: "Logo",
  },
  {
    name: "stylishShirt",
    icon: stylishShirt,
    helperText: "Texture",
  },
];
export const modelTabs = [
  {
    name: "tshirt",
    icon: logoShirt,
    helperText: "T-Shirt",
  },
  {
    name: "poloShirt",
    icon: poloShirt,
    helperText: "Polo",
  },
  {
    name: 'mug',
    icon: mug,
    helperText: "Mug",
  },
  {
    name: 'diary',
    icon: diary,
    helperText: 'Diary',
  }
];

export const DecalTypes = {
  logo: {
    stateProperty: "logoDecal",
    filterTab: "logoShirt",
  },
  full: {
    stateProperty: "fullDecal",
    filterTab: "stylishShirt",
  },
};
