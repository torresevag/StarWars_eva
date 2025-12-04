
import React, {useEffect, useState} from "react";
import {useParams, useNavigate, useLocation} from "react-router-dom";
import { SWAPI_URL } from "../swapiFetch";


export const Vehicle = () => {
    const {uid}= useParams();
    const navigate= useNavigate();
    const location = useLocation();
    const state= location.state;
    const [vehicle, setVehicle]=useState();



useEffect(()=>{
    const fetchVehicle= async()=>{
        const res = await fetch(`${SWAPI_URL}vehicles/${uid}`);
        const data= await res.json();
        setVehicle(data.result.properties);
    };
    fetchVehicle();
}, [uid, vehicle]);

if(!vehicle)
    return (<div className="spinner-border text-warning" role="status">
  <span className="visually-hidden">Loading...</span>
</div>);

    return (
        <div className="container mt-5 info ">
            <h1>{vehicle.name}</h1>
            <ul>
                <li>Nombre: {vehicle.name}</li>
                <li>Modelo: {vehicle.model}</li>
                <li>Fabricante: {vehicle.manufacturer}</li>
                <li>Pasajeros: {vehicle.passengers}</li>
                <li>Precio: {vehicle.cost_in_credits} Credits</li>

            </ul>
            <button className="btn btn-warning mt-3 info-boton" onClick={()=>navigate(-1)}>VOLVER</button>
        </div>
        
        
    )
}