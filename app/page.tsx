import Chaardham from "@/components/common/Chaardham";
import SpaceSlider from "@/components/common/SpaceSlider";
import BookingServices from "./BookingServices";
import Gallary from "./Gallary";
import HeroSlider from "./HeroSlider";

export default function Home() {
  return (
   <>
            <HeroSlider />
            <BookingServices />
            <SpaceSlider />
            <Gallary />
            <Chaardham />
   </>
  );
}
