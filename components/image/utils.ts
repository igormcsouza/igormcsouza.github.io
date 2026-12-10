import {
  BookloudImage,
  CashlyticsImage,
  CitadelImage,
  MainImage,
  PymetaheuristicsImage,
  TetherImage,
} from ".";

export default function getImage(image: string) {
  switch (image) {
    case "main":
      return MainImage;
    case "tether":
      return TetherImage;
    case "cashlytics":
      return CashlyticsImage;
    case "citadel":
      return CitadelImage;
    case "bookloud":
      return BookloudImage;
    case "pymetaheuristics":
      return PymetaheuristicsImage;
    default:
      return MainImage;
  }
}
