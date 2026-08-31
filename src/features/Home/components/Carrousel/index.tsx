import CardInstagram from "../CardInstagram";
import { ROUTE_CARDS } from "../../constants";

const CarrouselInstagram = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-950 px-4">
      <CardInstagram routes={ROUTE_CARDS} />
    </div>
  );
};

export default CarrouselInstagram;