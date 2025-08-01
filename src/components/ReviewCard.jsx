const ReviewCard = ({ imgUrl, name, buyerType, review, className }) => {
  return (
    <div
      className={`bg-Very-Dark-Magenta rounded-lg text-Light-Grayish-Magenta px-8 pt-10 pb-8 xl:w-[350px] xl:h-[236px] ${className}`}
    >
      <div className="flex gap-6 mb-6">
        <img src={imgUrl} alt={name} className="size-10 rounded-full" />
        <div className="text-[1.0625rem]/[1.2rem]">
          <p className="font-bold">{name}</p>
          <p className="text-Soft-Pink ">{buyerType}</p>
        </div>
      </div>

      <p className="font-medium ">{review}</p>
    </div>
  );
};

export default ReviewCard;
