import ReviewCard from "./ReviewCard";
import imgColton from "../assets/images/image-colton.jpg";
import imgIrene from "../assets/images/image-irene.jpg";
import imgAnne from "../assets/images/image-anne.jpg";

const reviews = [
  {
    id: 1,
    imgUrl: imgColton,
    name: "Colton Smith",
    buyerType: "Verified Buyer",
    review:
      '" We needed the same printed design as the one we had ordered a week prior. Not only did they find the original order, but we also received it in time. Excellent!"',
  },
  {
    id: 2,
    imgUrl: imgIrene,
    name: "Irene Roberts",
    buyerType: "Verified Buyer",
    review:
      '"Customer service is always excellent and very quick turn around. Completely delighted with the simplicity of the purchase and the speed of delivery."',
  },
  {
    id: 3,
    imgUrl: imgAnne,
    name: "Anne Wallace",
    buyerType: "Verified Buyer",
    review:
      '"Put an order with this company and can only praise them for the very high standard. Will definitely use them again and recommend them to everyone!"',
  },
];
const ReviewContainer = () => {
  const positionClass = [
    "xl:place-self-start",
    "xl:place-self-center",
    "xl:place-self-end",
  ];

  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:h-[266px] xl:gap-[30px] ">
      {reviews.map(({ id, imgUrl, name, buyerType, review }, index) => {
        return (
          <ReviewCard
            key={id}
            imgUrl={imgUrl}
            name={name}
            buyerType={buyerType}
            review={review}
            className={positionClass[index]}
          />
        );
      })}
    </div>
  );
};

export default ReviewContainer;
