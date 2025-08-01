import RaitingCard from "./RaitingCard";

const ratings = ["Reviews", "Report Guru", "BestTech"];
const RratingContainer = () => {

  const positionClass = ["xl:place-self-start", "xl:place-self-center", "xl:place-self-end"];
  return (
    <div className="flex flex-col gap-4 xl:w-[540px] xl:justify-center ">
      {ratings.map((rating, index) => {
        return (
          <RaitingCard
            key={rating}
            text={rating}
            className={positionClass[index]}
          />
        );
      })}
    </div>
  );
};

export default RratingContainer;
