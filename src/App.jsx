function App() {

  const fruits = ["Apple", "Banana", "Orange"];
  const name = "Yersin";
  const year = 2026;
  const age = 20;

  return (
    <div className="container">
      <h1>Hello, {name}!</h1>
      <p>Current year: {year}</p>
      <p>5 + 5 = {5 + 5}</p>
      <p>10 &gt; 5 = {10 > 5}</p>

      <p>
        Status: {age >= 18 ? "Adult" : "Minor"}
      </p>

      {age >= 18 && <p>You are allowed to vote.</p>}

      <h2>Fruits List</h2>
  <ul>
    {fruits.map((fruit, index) => (
    <li key={index}>{fruit}</li>
  ))}
  </ul>
  <Greeting name="Aikumis" />
  <h1>Profile Card Example</h1>

      <ProfileCard
        name="Yersin"
        profession="Student"
        image="/me.jpeg"
        isActive={true}
      />

<button onClick={() => alert(name)}>
  View Name
</button>
    </div>
  );
}
function Greeting(props) {
  return <h2>Hello, {props.name}!</h2>;
}

function ProfileCard({ name, profession, image, isActive }) {
  return (
    <div className="card">
      <img src={image} alt={name} width="150" />

      <h2>{name}</h2>
      <p>{profession}</p>

      <p>
        Status: {isActive ? "Active" : "Inactive"}
      </p>
    </div>
  );
}

export default App;