import { useLinkClickHandler } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";



export const Favorites = () => {
   const {store, dispatch} =useGlobalReducer()

   const eliminarFavorito = (index) => {
    const name = store.favoriteList[index];
    dispatch({type:"remove_favorite", payload: {name}});
   }
    return (<>
    
    <div className="dropdown show">
  <a className="btn btn-warning dropdown-toggle faboton" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
    Favorites
  </a>

  <ul className="dropdown-menu" aria-labelledby="dropdownMenuLink">
    {store.favoriteList.map((item, index)=> 
       <li key={index}><a className="dropdown-item">{item} <button className="basurita" onClick={()=>eliminarFavorito(index)}>🗑️</button></a></li> )}
   
  </ul>
</div>
    </>)
}