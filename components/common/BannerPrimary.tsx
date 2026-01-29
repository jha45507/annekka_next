const BannerPrimary = ({ url, position, phoneUrl = "" , alt = "" }: any) => {

  return (
    <section className={`w-full relative`}>
      <div className="hidden md:block">
        <img src={url} alt={alt ?? "chaardham"} width={1800} height={500} style={{ width: "100%", height: "auto" }} className={`w-full h-full bg-no-repeat bg-cover bg-${position}`} />
      </div>
      <div className="block md:hidden">
        <img src={phoneUrl || url} alt={alt ?? "chaardham"} width={1800} height={500} style={{ width: "100%", height: "auto" }} className={`w-full h-full bg-no-repeat bg-cover bg-${position}`} />
      </div>
    </section>
  );
}

export default BannerPrimary;