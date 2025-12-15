export default function resReducer(currentState, action) {
  const type = action.type;
  const { fNumber, sNumber } = action.payload;

  switch (type) {
    case "sum":
      return Number(fNumber) + Number(sNumber);
    case "mutli":
      return Number(fNumber) * Number(sNumber);
    case "divide":
      return Number(fNumber) / Number(sNumber);
    case "sub":
      return Number(fNumber) - Number(sNumber);
  }

  return currentState;
}
