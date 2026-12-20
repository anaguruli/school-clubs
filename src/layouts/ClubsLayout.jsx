import { Outlet, NavLink } from "react-router-dom";

function ClubsLayout() {
  return (
    <div className="page">
      <h1>School Clubs</h1>
      <nav className="club-menu">
        <NavLink to="/clubs">All Clubs</NavLink>
        <NavLink to="/clubs/favorites">Favorites</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
export default ClubsLayout;
