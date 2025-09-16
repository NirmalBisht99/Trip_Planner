import Hero from "./components/custom/Hero"

import { generateTravelPlan } from "./service/AIModel";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    generateTravelPlan("Las Vegas", 3, "Couple", "Cheap");
  }, []);

  return (
    <div>
      <h1>Travel Planner</h1>
      <Hero></Hero>
    </div>
  );
}


export default App;
