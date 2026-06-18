import CottageCard from "./components/CottageCard";

function App(){
  return (
    <div className="App bg-blue-50 p-5 m-5 border rounded-lg shadow">
      <h1 className="text-4xl font-bold font-serif text-center">Neypes Cottages</h1>
      <p>You can browse and book cottages here.</p>

      <div className="CottageCard-container">
        <CottageCard
        name="Cottage 1"
        image=""
        inclusion=""
        price=""
        />
        <CottageCard
        name="Cottage 2"
        image=""
        inclusion=""
        price=""
        />
        <CottageCard
        name="Cottage 3"
        image=""
        inclusion=""
        price=""
        />
        <CottageCard
        name="Cottage 4"
        image=""
        inclusion=""
        price=""
        />
        <CottageCard
        name="Cottage 5"
        image=""
        inclusion=""
        price=""
        />
      </div>
    </div>
  );
}

export default App;