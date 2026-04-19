export default function Counter({ count, setCount }) {
  console.log("Counter rendered");

  return (
    <div>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}