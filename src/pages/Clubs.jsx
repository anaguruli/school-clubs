import { Link } from "react-router-dom";

const clubs = [
  { id: "1", name: "Programming Club" },
  { id: "2", name: "Art Club" },
  { id: "3", name: "Science Club" }
];

function Clubs() {
  return (
    <div>
      <h2>All Clubs</h2>
      {clubs.map((club) => (
        <div key={club.id}>
          <h3>{club.name}</h3>
          <Link to={`/clubs/${club.id}`}>View details</Link>
        </div>
      ))}
    </div>
  );
}
export default Clubs;
