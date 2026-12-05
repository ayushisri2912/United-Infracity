import React from 'react';
import TownshipHero from '../township/TownshipHero';
import ProjectOverview from '../township/ProjectOverview';
import LifestyleAmenities from '../township/LifestyleAmenities';
import LuxuryInteriors from '../township/LuxuryInteriors';
import LocationConnectivity from '../township/LocationConnectivity';
import FloorPlans from '../township/FloorPlans';
import TechnicalSpecifications from '../township/TechnicalSpecifications';
import ProjectEnquiry from '../township/ProjectEnquiry';

export default function UnitedTownshipPage() {
  return (
    <div className="bg-[#F8F6F1] text-[#141414] font-montserrat antialiased selection:bg-[#C49D55] selection:text-white">
      <TownshipHero />
      <ProjectOverview />
      <LifestyleAmenities />
      <LuxuryInteriors />
      <LocationConnectivity />
      <FloorPlans />
      <TechnicalSpecifications />
      <ProjectEnquiry />
    </div>
  );
}
