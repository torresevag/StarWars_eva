
export const SWAPI_URL = "https://www.swapi.tech/api/"


export const getCharacterList = async () => {
 const httpResponse= await fetch("https://www.swapi.tech/api/people")
 const data = await httpResponse.json();
  return data.results;
}



export const getPlanetList = async () => {
     const httpResponse = await fetch("https://www.swapi.tech/api/planets");
 const data = await httpResponse.json();
  return data.results;
}


export const getVehicleList = async() => {
     const httpResponse= await fetch("https://www.swapi.tech/api/vehicles")
 const data = await httpResponse.json();
  return data.results;
}

