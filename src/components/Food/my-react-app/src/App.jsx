import ActionAreaCard from "./components/card1.jsx";
import ActionAreaCard1 from "./components/card2.jsx";
import ActionAreaCard2 from "./components/card3.jsx";
import ActionAreaCard3 from "./components/card4.jsx";
import ActionAreaCard4 from "./components/card5.jsx";
import ActionAreaCard5 from "./components/card6.jsx";
import ActionAreaCard6 from "./components/card7.jsx";
import ActionAreaCard7 from "./components/card8.jsx";
import ActionAreaCard8 from "./components/card9.jsx";
import ActionAreaCard9 from "./components/card10.jsx";
import RestaurantMenuFrontend from "./components/restaurant_menu_frontend.jsx";
import "./App.css";
import FoodCards from "./components/FoodCards.jsx";

function App() {
  return (
    <div className="page">
      <RestaurantMenuFrontend />

      <div className="cards-container">
        <ActionAreaCard />
        <ActionAreaCard1 />
        <ActionAreaCard2 />
        <ActionAreaCard3 />
        <ActionAreaCard4 />
        <ActionAreaCard5 />
        <ActionAreaCard6 />
        <ActionAreaCard7 />
        <ActionAreaCard8 />
        <ActionAreaCard9 />
        <FoodCards />
      </div>
      
    </div>
  );
}

export default App;
