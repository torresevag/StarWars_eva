
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import {Card} from '../components/Card.jsx'
import {useEffect, useState} from 'react'
import {getCharacterList, getPlanetList, getVehicleList} from '../swapiFetch'
import {useNavigate} from "react-router-dom"


export const MOCK_IMG_SRC = 'https://hips.hearstapps.com/hmg-prod/images/star-wars-characters-ranked-1577122930.jpg?crop=1.00xw:1.00xh;0,0&resize=1800:*'
export const MOCK_IMG_SRC_PLANET= 'https://cdnb.artstation.com/p/assets/images/images/062/619/673/medium/nash-heller-19.jpg?1683574631'
export const MOCK_IMG_SRC_VEHICLE='https://pictures.abebooks.com/isbn/9780241369838-es.jpg'

	


export const Home = () => {

	const navigate = useNavigate()
	const {store, dispatch} = useGlobalReducer();


	useEffect(() => {
		const fetchData = async () => {
			const characterList = await getCharacterList();
			dispatch({type: "update_character_list", payload: characterList });

			const planetList = await getPlanetList();
			dispatch ({type: "update_planet_list", payload: planetList });
			
			const vehicleList = await getVehicleList();
			dispatch({type: "update_vehicle_list", payload: vehicleList });
		}
		fetchData();
	}, [dispatch]);

	return (
		
		<div className="text-center mt-5">
			<h1>HOME</h1>


		 <div className="cards-container">
			{store.characterList.map((character) => (
				
				<Card  
						key={character.uid} 
						imgURL={MOCK_IMG_SRC} 
						title={character.name}
						onOpen={ () => navigate(`/people/${character.uid}`, {state: character})}
						>
					
						<ul>
						
						<li>Genero : <a onClick={() => navigate(`/people/${character.uid}`, {state: character})}>Saber mas...</a></li>
						<li>Altura : <a onClick={() => navigate(`/people/${character.uid}`, {state: character})}>Saber mas...</a></li>
					</ul>	
				
					</Card> 
				))}
				</div>

<br/>
<br/>
						

			<div className="cards-container mt-5">
				{store.planetList.map((planet)=>(
				<Card  	key={planet.uid} 
						imgURL={MOCK_IMG_SRC_PLANET} 
						title={planet.name}
						onOpen={()=> navigate(`/planets/${planet.uid}`, {state:planet})}
						>
						
						
					<ul>
					
						<li>Diametro : <a onClick={() => navigate(`planets/${planet.uid}`, {state: planet})}>Saber mas...</a></li>
						<li>Clima: <a onClick={() =>  navigate(`planets/${planet.uid}`,  {state: planet})}>Saber mas...</a></li>
						</ul>
				
					</Card> ))}

				</div>			
				<br/>
				<br/>

				
				<div className="cards-container">
			{store.vehicleList.map((vehicle) =>(
				<Card  key={vehicle.uid}
					imgURL={MOCK_IMG_SRC_VEHICLE} 
					title={vehicle.name}
						onOpen={()=>  navigate(`/vehicles/${vehicle.uid}`, {state: vehicle})}
						>
						
				
					<ul>
						
						<li>Modelo : <a onClick={() => navigate(`/vehicles/${vehicle.uid}`, {state: vehicle})}>Saber mas...</a></li>
						<li>Precio: <a onClick={() => navigate(`/vehicles/${vehicle.uid}`, {state: vehicle})}>Saber mas...</a></li>
												</ul>
				
					</Card> 
				))}
				</div>

			</div>
		)
	
};
			

			