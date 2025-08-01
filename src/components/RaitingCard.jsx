import star from "../assets/images/icon-star.svg";
const RaitingCard = ({ text, className }) => {
  return (
    <div className={`bg-Light-Grayish-Magenta rounded-lg p-4 xl:flex xl:w-[445px] xl:justify-center xl:items-center xl:gap-8 ${className}`}>
      <div className="flex gap-2 place-content-center mb-4 xl:mb-0">
        <img className="size-4" src={star} alt="star" />
        <img className="size-4" src={star} alt="star" />
        <img className="size-4" src={star} alt="star" />
        <img className="size-4" src={star} alt="star" />
        <img className="size-4" src={star} alt="star" />
      </div>
      <p className="text-center text-[1.0625rem] text-Very-Dark-Magenta font-bold">Rated 5 Stars in {text}</p>
    </div>
  );
};

export default RaitingCard;
