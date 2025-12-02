import FeatureProducts from "./FeatureProducts";
import Slider from "./Slider";


export default function Home() {
  return (
    <div>
      <div className="sm:grid grid-cols-2 w-11/12 mx-auto  justify-center h-80 items-center mt-9">
          <div className="space-y-2">
            <h1 className="text-5xl">One stop solution <span className="text-pink-700">E-Store</span></h1>
            <p className="text-gray-700">Discover the latest headphones, earphones, mobiles, tablets etc .</p>
            <p className="text-gray-700">Exulusive deals just for you!</p>
            <button className="bg-[#fc1dd72a] px-4 py-1.5 text-pink-800">Shop Now</button>
          </div>
          <div className="">
            <Slider></Slider>
          </div>
      </div>

      <div className="mt-10">
        <FeatureProducts></FeatureProducts>
      </div>
    </div>
  );
}
