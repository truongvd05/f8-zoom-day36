import { Outlet } from 'react-router';
import Header from '../../components/header';
import AuthSidebar from './AuthSidebar';

function AuthLayout() {
    return (
        <>
        <Header />
        <AuthSidebar/>
        <Outlet/>
        </>
    )
}

export default AuthLayout;