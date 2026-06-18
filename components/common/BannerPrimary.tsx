import Img from "../Image";

const BannerPrimary = ({ url, position, phoneUrl = "" , alt = "" }: any) => {

  return (
    <section className={`w-full relative`}>
      <div className="hidden md:block">
        <Img src={url} alt={alt ?? "chaardham"} width={1800} height={500} className={`w-full h-full bg-no-repeat bg-cover bg-${position}`} />
      </div>
      <div className="block md:hidden">
        <Img src={phoneUrl || url} alt={alt ?? "chaardham"} width={1800} height={500} className={`w-full h-full bg-no-repeat bg-cover bg-${position}`} />
      </div>
    </section>
  );
}

export default BannerPrimary;