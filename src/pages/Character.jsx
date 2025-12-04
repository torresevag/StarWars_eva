
import React, {useState, useEffect} from 'react';
import {useNavigate, useParams, useLocation} from "react-router-dom";
import { SWAPI_URL } from '../swapiFetch';




export const Character = () => {
    const {uid} =useParams();
    const navigate = useNavigate();
    const location= useLocation();
    const state = location.state;
    const [character, setCharacter]= useState();

  



    useEffect(()=>{
        const fetchCharacter = async() => {
            const res = await fetch(`https://www.swapi.tech/api/people/${uid}`)
            const data = await res.json();
            setCharacter(data.result.properties);
        };
        fetchCharacter();
    }, [uid, character]);

    if(!character) 
        return(<div className="spinner-border text-warning spinner" role="status">
  <span className="visually-hidden">Loading...</span>
</div>)
        return (
        
            <div className="contaier mt-5 info ">
                 <h1>{character.name}</h1>
                     <ul>
                        <li>Nombre: {character.name}</li>
                        <li>Género: {character.gender}</li>
                        <li>Altura: {character.height}</li>
                        <li>Peso: {character.mass}</li>
                        <li>Color de pelo: {character.hair_color}</li>
                        <li>Color de ojos: {character.eye_color}</li>
                        <li>Año de nacimiento: {character.birth_year}</li>

                    </ul>
                    <button className="btn btn-warning mt-3 info-boton" onClick={()=> navigate(-1)}>VOLVER</button>
            

            </div>


        


    )

 }