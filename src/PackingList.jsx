import Item from "./Item.jsx";
export default function PackingList() {
  return (
    <section
      style={{
        backgroundColor: "purple",
        color: "skyblue",
        width: "400px",
        padding: "20px 10px",
        margin: "auto",
        textAlign: "start",
        borderRadius: "10px",
      }}
    >
      <h1>Sally Ride's Packing List</h1>
      <ul style={{ listStyle: "none" }}>
        <Item isPacked={true} name="Space suit" />
        <Item isPacked={true} name="Helmet with a golden leaf" />
        <Item isPacked={false} name="Photo of Tam" />
      </ul>
    </section>
  );
}
