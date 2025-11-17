
import Hero from '../../Hero/Hero';
import Single_PeoplePage from './Component/Single_PeoplePage';
import Education from './Component/Education';
const Team_Single = () => {
  return (
    <>
      <Hero title="Robert Fox" breadcrumb="Team" />
      <Single_PeoplePage/>
      <Education />
    </>
  )
}

export default Team_Single
