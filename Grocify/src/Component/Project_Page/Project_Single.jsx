import CustomFabrication from './Our_Strategies/CustomFabrication';
import OurStrategies from './OurStrategies/Our_Strategies';
import OurApproach from './OurApproach/OurApproach';
import Hero from '../Hero/Hero';
const ProjectSingle = () => {
  return (
    <>
      <Hero title="Custom Fabrication" breadcrumb="Team" />  
      <CustomFabrication />
      <OurStrategies />
      <OurApproach />
    </>
  )
};

export default ProjectSingle;