import Background from "./components/Background";
import Hero from "./components/hero";
import RatingContainer from "./components/ratingContainer";
import ReviewContainer from "./components/ReviewContainer";

function App() {
  return (
    <main className="font-LeagueSpartan px-6 py-20 relative xl:px-[165px]  ">
      <Background />
      <div className="mb-12 xl:flex">
        <Hero />
        <RatingContainer />
      </div>
      <ReviewContainer />
    </main>
  );
}

export default App;
