import Header from "../../components/header";
import { Outlet } from "react-router";
import Footer from "./footer";
function DefaultLayout() {
 return (
   <>
      <Header/>
      <Outlet/>
      <Footer/>
   </>
 )
}

export default DefaultLayout;