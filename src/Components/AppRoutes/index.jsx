import { BrowserRouter as Router, HashRouter, Routes, Route  } from 'react-router'
import DefaultLayout from '../../layouts/Defaultlayout/components';
import AuthLayout from '../../layouts/AuthLayout/components';
import AdminLayout from '../../layouts/AdminLayout/components';

import Home from '../../pages/Home';
import About from '../../pages/About';
import Posts from '../../pages/Posts';
import PostsDetail from '../../pages/PostDetail';
import Contact from '../../pages/Contact';
import Privacy from '../../pages/Privacy';
import Login from '../../pages/Login';
import Register from '../../pages/Register';
import User from '../../pages/User';
import DashBoard from '../../pages/DashBoard';
import Setting from '../../pages/Settings';
import NotFound from '../../pages/NotFound';
import SomeLayout from '../../layouts/SomeLayout';

import ScrollToTop from '../ScrollToTop';

function AppRoutes() {
    return (
    <HashRouter>
                <ScrollToTop/>
            <Routes>
                <Route element={<SomeLayout/>}>
                {/* default layout */}
                    <Route  element={<DefaultLayout />}>
                        <Route index path='/' element={<Home/>}/>
                        <Route path='/about' element={<About/>}/>
                        <Route path='/posts' element={<Posts/>}>
                            <Route path='/posts/page/:page' element={<Posts/>}/>
                        </Route>
                        <Route path='/Posts/:id' element={<PostsDetail/>}/>
                        <Route path='/contact' element={<Contact/>}/>
                        <Route path='/privacy' element={<Privacy/>}/>
                    </Route>
                    {/* ausidebar */}
                    <Route element={<AuthLayout />}>
                        <Route path='/login' element={<Login/>}/>
                        <Route path='/register' element={<Register/>}/>
                    </Route>
                    {/* adminlayout */}
                    <Route path='/admin' element={<AdminLayout/>}>
                        <Route index element={<DashBoard />} />
                        <Route path='user' element={<User/>} />
                        <Route path='setting' element={<Setting/>} />
                    </Route>
                    <Route path='/*' element={<NotFound/>}></Route>
                </Route>
            </Routes>
    </HashRouter>
    )
}

export default AppRoutes;