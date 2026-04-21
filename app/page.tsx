import Chaardham from "@/components/common/Chaardham";
import SpaceSlider from "@/components/common/SpaceSlider";
import BookingServices from "./BookingServices";
import Gallary from "./Gallary";
import HeroSlider from "./HeroSlider";
import { HotelSchema } from "@/schemas/HotelSchema";

export default function Home() {
  return (
    <>
      {
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(HotelSchema),
          }}
        />
      }
      <HeroSlider />
      <BookingServices />
      <SpaceSlider />
      <Gallary />
      <Chaardham />
    </>
  );
}
