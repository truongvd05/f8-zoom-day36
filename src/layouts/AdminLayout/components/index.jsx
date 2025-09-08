import { Outlet } from "react-router";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminFooter from "./AdminFooter";

function AdminLayout() {
    return (
        <>
            <AdminHeader/>
            <AdminSidebar/>
            <Outlet/>
            <AdminFooter/>
        </>
    )
}

export default AdminLayout;