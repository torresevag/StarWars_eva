import React, {useEffect, useState} from "react";
import {useParams, useNavigate, useLocation} from "react-router-dom";
import {SWAPI_URL} from "../swapiFetch";


export const Planet = () => {
    const {uid} = useParams();
    const navigate = useNavigate();
    const location= useLocation();
    const state = location.state; 
    const [planet ,setPlanet]= useState();

      

  useEffect(()=>{
    const fetchPlanet= async() => {
        const res = await fetch(`${SWAPI_URL}planets/${uid}`);
        const data = await res.json();
        setPlanet(data.result.properties);
    };
    fetchPlanet();
  }, [uid, planet]);

  if(!planet) 
  return (<div className="spinner-border text-warning " role="status">
  <span className="visually-hidden">Loading...</span>
</div>)



    return (
        <div className="container mt-5 info ">
            <h1>{planet.name}</h1>
            <ul>
                <li>Nombre: {planet.name}</li>
                <li>Clima: {planet.climate}</li>
                <li>Terreno: {planet.terrain}</li>
                <li>Diámeyro: {planet.diameter}</li>
                <li>Gravedad: {planet.gravity}</li>
                <li>Rotación: {planet.rotation_period}</li>
            </ul>

<button className="btn btn-warning mt-3 info-boton" onClick={()=> navigate(-1)}>VOLVER</button>

        </div>
        
        
        
    )
}