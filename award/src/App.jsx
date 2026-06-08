import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Register from "./component/Register";
import Login from "./component/login";
import Loading from "./component/Loading";
import Content from "./component/Content";
import About from "./component/about";
import Winners from "./component/winners";
import Best from "./component/best";
import Review from "./component/review";
import Male from "./component/male";
import Female from "./component/female";
import Social from "./component/Social";
import Health from "./component/Health";
import Edit from "./component/Edit";
import Dance from "./component/Dance";
import Musician from "./component/Musician";
import Travel from "./component/Travel";
import Admin from "./component/Admin";
import Informative from "./component/Informative";
import Sport from "./component/Sport";  
import Emerging from "./component/Emerging"; 
import Life from "./component/Life";
import Style from "./component/Style";
import Artist from "./component/Artist";
import Inspiration from "./component/Inspiration";
import Food from "./component/Food";
import Live from "./component/Live";
import Memer from "./component/Memer";
import Mela from "./component/Mela";
function App() {
  return (
    <Router>
      <Routes>
        {/* Auth / General */}
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/loading" element={<Loading />} />

        {/* Main Content / Navigation */}
        <Route path="/content" element={<Content />} />
        <Route path="/about" element={<About />} />
        <Route path="/winners" element={<Winners />} />

        {/* Award Categories */}
        <Route path="/best-creator" element={<Best />} />
        <Route path="/review" element={<Review />} />
        <Route path="/male" element={<Male />} />
        <Route path="/funny-female" element={<Female />} />
        <Route path="/social-impact" element={<Social />} />
        <Route path="/medical" element={<Health />} />
        <Route path="/editing" element={<Edit />} />
        <Route path="/dance" element={<Dance />} />
        <Route path="/Musician" element={<Musician />} />
        <Route path="/travel" element={<Travel />} />
        <Route path="/info" element={<Informative />} />
        <Route path="/sport-info" element={<Sport />} />   
        <Route path="/emerging" element={<Emerging/>}/>
        <Route path="/fitness" element={<Life/>}/>
        <Route path="/lifestyle" element={<Style/>}/>
        <Route path="/artist" element={<Artist/>}/>
        <Route path="/inspiration" element={<Inspiration/>}/>
        <Route path="/Chef" element={<Food/>}/>
        <Route path="/live" element={<Live />} />
        <Route path="/memer" element={<Memer />} />
        <Route path="/mela" element={<Mela />} />



        {/* Admin */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;