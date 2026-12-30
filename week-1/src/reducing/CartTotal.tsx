import ProblemCard from "../extras/ProblemCard";

// cart.reduce((acc, curr) => , default value)

// find the total cost (price * quantity) for each item in the list
// add the total cost of all the items together
// NOTE: reduce returns a value instead of manipulating the array

export const CartTotal = () => {
  const cart = [
    { id: 1, name: "Book", price: 10, quantity: 2 },
    { id: 2, name: "Pen", price: 3, quantity: 5 },
  ];


  const total = cart.reduce((acc, curr) => {
    acc += curr.price * curr.quantity;
    return acc;
  }, 0) // first iteration: 20      second iteration 20 + 15 = 35.  35 will be the value of total

  return (
    <ProblemCard
      title="Reduce 09 — Calculate totals"
      method="reduce"
      question="Use reduce() to calculate total cost: sum(price * quantity)."
      dataPreview={cart}
    >
      Total Cart: {total}
    </ProblemCard>
  );
};