import ProblemCard from "../extras/ProblemCard";



// searchTerm gets passed in as an argument/prop
// EX: if searchTerm is in the array "items", then filter them and map them 

export const SearchSimulation = ({ searchTerm }: { searchTerm: string }) => {
  const items = ["React", "JavaScript", "TypeScript", "Node", "CSS"];

  const searchResults = items.filter((item) => item.includes(searchTerm));

  return (
    <ProblemCard
      title="Filter 08 — Search simulation"
      method="filter"
      question="Filter items that include the searchTerm prop (case-insensitive), then render them."
      dataPreview={{ items, searchTerm }}

    >
      {searchResults.map((item) => <p>{item}</p>)}
    </ProblemCard>
  );
};