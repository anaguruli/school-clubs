import { useParams, Link } from "react-router-dom";

const clubs = [
  { id: "1", name: "Programming Club",
    description: "Learn to code and build projects." },
  { id: "2", name: "Art Club",
    description: "Explore creativity and visual arts." },
  { id: "3", name: "Science Club",
    description: "Discover science through experiments." }
];

function ClubDetails() {
  const { clubId } = useParams();
  const club = clubs.find((item) => item.id === clubId);

  if (!club) return <h2>Club not found</h2>;

  return (
    <div>
      <h2>{club.name}</h2>
      <p>{club.description}</p>
      <Link to="/clubs">Back to clubs</Link>
    </div>
  );
}
export default ClubDetails;
