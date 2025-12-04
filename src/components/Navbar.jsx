import { Link } from "react-router-dom";
import {Favorites} from "./Favorites"

export const Navbar = () => {

	return (
		<nav className="navbar">
			<div className="container">
				<Link to="/">
					
					<span className="navbar-brand mb-0 h1"><img className="logo-nav"  src="https://img.icons8.com/?size=100&id=21576&format=png&color=000000"></img></span>
				</Link>
				<div className="ml-auto">
					
					<Favorites/>
					
				</div>
			</div>
		</nav>
	);
};