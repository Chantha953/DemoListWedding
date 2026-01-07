import { Snowfall } from "@namnguyenthanhwork/react-snowfall-effect";
import flowerPetals from '../assets/flowerPetals.png'
const SnowFallBackground = () => {
  return (
    <div className="z-0 position-absolute pointer-events-none">
      <Snowfall snowflakeCount={50} images={[flowerPetals]} />
    </div>
  );
};
export default SnowFallBackground;