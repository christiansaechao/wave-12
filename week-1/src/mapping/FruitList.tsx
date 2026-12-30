import ProblemCard from "../extras/ProblemCard";

export function RenderFruitList() {
  const fruits = ["Banana", "Apple", "Kiwi"];

  return (
    <ProblemCard
      title="Map 01 — Render a list of strings"
      method="map"
      question="Render each fruit inside an <li>."
      dataPreview={fruits}
    >
      {/* code here */}
    </ProblemCard>
  );
}