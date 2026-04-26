import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// user page
import Main_Home_page from './components/User_page/Home_page/Main_Home_page'
import Main_Services_page from './components/User_page/Services_page/Main_Services_page'
import Main_Adoption_Page from './components/User_page/Our_Vets/Adoption_page/Main_Adoption_Page'
import Main_Care_Tips_Page from './components/User_page/Our_Vets/Care_Tips_page/Main_Care_Tips_Page'
import Main_Contact_Page from './components/User_page/Contect_page/Main_Contact_Page'
import Main_Booking_page from './components/User_page/Booking_page/Main_Booking_page'
import GeneralCheckups from './components/User_page/Services_page/Services_Category/GeneralCheckups';
import DentalExamsCard from './components/User_page/Services_page/Services_Category/DentalExamsCard';
import VaccinationPlan from './components/User_page/Services_page/Services_Category/VaccinationPlan';
import PetSurgery from './components/User_page/Services_page/Services_Category/PetSurgery';
import ProfileCard from './components/User_page/Our_Vets/Adoption_page/ProfileCard';
import Login from './components/Auth_page/Login'
import Main_Dashboard from './components/Admin_page/Dashboard_page/Main_Dashboard';
import Main_Appointments from './components/Admin_page/Appointments_page/Main_Appointments'
import Main_Vets from './components/Admin_page/Vets_page/Main_Vets'
import Main_Services from './components/Admin_page/Services_page/Main_Services'
import Main_Adoption from './components/Admin_page/Adoption_page/Main_Adoption'
import Main_Care_Tips from './components/Admin_page/Care_Tips_page/Main_Care_Tips'
import Main_Testimonials from './components/Admin_page/Testimonials_page/Main_Testimonials'
import Main_Users from './components/Admin_page/Users_page/Main_Users'
import Main_Settings from './components/Admin_page/Settings_page/Main_Settings'
import Services_edit from './components/Admin_page/Services_page/Services_edit';






function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
        <Routes>
          {/* Auth */}
          <Route path='/login' element={(<Login/>)}/>

          {/* admin page */}

          <Route path='/dashboard' element={(<Main_Dashboard/>)}/>
          <Route path='/appointments' element={(<Main_Appointments/>)}/> 
          {/* <Route path='/vets' element={(<Main_Vets/>)}/>  */}
          <Route path='/admin_services' element={(<Main_Services/>)}/>
          <Route path='/services/edit' element={(<Services_edit/>)} /> 
          
          <Route path='/admin_adoption' element={(<Main_Adoption/>)}/>
          <Route path='/admin_care-tips' element={(<Main_Care_Tips/>)}/>
          {/* <Route path='/testimonials' element={(<Main_Testimonials/>)}/> */}
          <Route path='/users' element={(<Main_Users/>)}/>
          <Route path='/settings' element={(<Main_Settings/>)}/>


            {/* user page */}
           <Route path="/" element={<Main_Home_page/>} />
           <Route path="/services" element={<Main_Services_page/>} />
           <Route path="/adoption" element={<Main_Adoption_Page/>} />
           <Route path="/care_tips" element={<Main_Care_Tips_Page/>} />
           <Route path="/contact" element={<Main_Contact_Page/>} />
           <Route path="/book" element={<Main_Booking_page/>} />
           <Route path="/general_checkups" element={<GeneralCheckups/>} />
           <Route path="/dental_examsCard" element={<DentalExamsCard/>} />
           <Route path="/vaccination_plan" element={<VaccinationPlan/>} />
           <Route path="/pet_surgery" element={<PetSurgery/>} />
           <Route path="/profile_card" element={<ProfileCard/>} />
        </Routes>
    </Router>
  )
}

export default App
