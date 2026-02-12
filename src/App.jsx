import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import FeatureSection from "./Components/FeatureSection";
import GuidedVideoSection from "./Components/GuidedVideoSection";
import ExploreCards from "./Components/ExploreCards"
import Profile from "./Components/Profile"
import "./App.css";
import React from 'react'


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureSection/>
      <GuidedVideoSection/>
      <ExploreCards/>
      <Profile/>
    </>
  );
}

export default App;
