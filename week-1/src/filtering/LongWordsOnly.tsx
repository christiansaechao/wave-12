import ProblemCard from "../extras/ProblemCard";

// array.filter((item) => conditional)

export const LongWordsOnly = () => {
  const words = [
    "tiny",
    "oranges",
    "bigger",
    "elephant",
    "cat",
    "giraffe",
    "tiger",
    "gorilla",
  ];


  return (
    <ProblemCard
      title="Filter 02 — Filter strings by length"
      method="filter"
      question="Render only words longer than 4 characters."
      dataPreview={words}
    >
    </ProblemCard>
  );
};
