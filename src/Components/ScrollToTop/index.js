import { useEffect } from "react";
import { useLocation } from "react-router";

function ScrollToTop() {
    const locatin = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [locatin.pathname]);
    return null;
}

export default ScrollToTop;
