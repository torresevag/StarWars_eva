// Import necessary components and functions from react-router-dom.

import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Character } from "./pages/Character";
import { Planet } from "./pages/Planet";
import { Vehicle } from "./pages/Vehicle";





export const router = createBrowserRouter(
    createRoutesFromElements(
    
    <Route element = {<Layout />} errorElement= {<h1>Not Found!</h1>} path="/">  
        <Route   index element={<Home />}  path="/" />
         <Route  element={<Character />} path= "/people/:uid" />
          <Route  element={<Planet/>} path= "/planets/:uid" />
           <Route  element={<Vehicle />} path= "/vehicles/:uid" />
      </Route>
    )
);