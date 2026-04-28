import { Route,Routes } from "react-router-dom";
import Login from '../pages/Login';
import Principal from '../pages/Principal';

function RoutesApp() {
  return (
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/Principal" element={<Principal/>} />
    </Routes>
  );
  
};


export default RoutesApp;