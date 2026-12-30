import "./App.css";
import { CapitalizeWords } from "./mapping/CapitalizeWords";
import { ConditionalRender } from "./mapping/ConditionalRender";
import { AdminsOnly } from "./filtering/AdminsOnly";
import { SearchSimulation } from "./filtering/SearchSimulation";
import { CartTotal } from "./reducing/CartTotal";
export function App() {

  return (
    <>
      <CapitalizeWords />
      <ConditionalRender />
      <AdminsOnly />
      <SearchSimulation
        searchTerm="e"
      />
      <CartTotal />

    </>
  );
}; 