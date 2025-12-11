import React from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import Navbar from '../components/Navbar';
import CharacterList from '../pages/Characters/CharacterList';
import EpisodesList from '../pages/Episodes/EpisodeList';
import LocationList from '../pages/Locations/LocationList';
import CharacterDetails from '../pages/Characters/CharacterDetails';
import EpisodeDetails from '../pages/Episodes/EpisodeDetails';
import LocationDetails from '../pages/Locations/LocationDetails';
import Favorites from '../pages/Favorites/Favorites';
import Footer from '../components/Footer';

const AppRoutes = () => {
    return(
   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path='/' element={<><Home/> <CharacterList/> <EpisodesList/> <LocationList/></>} />
    <Route path = '/Characters' element={<CharacterList/>}/>
     <Route path='/Characters/:id' element={ <CharacterDetails/>}/> 
    <Route path='/Episodes' element={<EpisodesList/>}/>
    <Route path='/Episodes/:id' element={<EpisodeDetails/>}/>
    <Route path='/Locations' element={<LocationList/>}/>
     <Route path='/Locations/:id' element={<LocationDetails/>}/>
     <Route path='/Favorites' element={<Favorites/>}/>
   </Routes>
   <Footer/>
   </BrowserRouter>
   );
}


export default AppRoutes;
