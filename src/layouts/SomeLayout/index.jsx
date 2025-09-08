import { Outlet } from "react-router";
import Navigation from "../Navigation";

function SomeLayout() {
    return (
        <>
            <Outlet/>
        </>
    )
}

export default SomeLayout;