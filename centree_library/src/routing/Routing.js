import React from 'react'
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
import Home from '../components/Home/Home'
import Header from '../layout/Header/Header'
import Login from '../components/Login/Login'
import Registration from '../components/Registration/Registration'
import Singlebook from '../components/Singlebook/Singlebook'
import AllGenre from '../components/AllGenre/AllGenre'
import GenreBooks from '../components/AllGenre/GenreBooks/GenreBooks'
import Library from '../components/Library/Library'
import AllAuthor from '../components/AllAuthor/AllAuthor'
import AuthorBooks from '../components/AllAuthor/AuthorBooks/AuthorBooks'
import About from '../components/About/About'
import Contact from '../components/Contact/Contact'
import Footer from '../layout/Footer/Footer'
import Profile from '../components/Profile/Profile'
import EditProfile from '../components/EditProfile/EditProfile'
import ProtectedRoutes from './isAuth/ProtectedRoutes'
import PageNotFound from '../components/PageNotFound/PageNotFound'
import Download from '../components/Download/Download'
import VerifyEmail from '../components/VerifyEmail/VerifyEmail'
import Subscribe from '../components/Subscribe/Subscribe'

function Routing() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="registration" element={<Registration />} />
        <Route path="verify-email" element={<VerifyEmail />} />
        <Route element={<ProtectedRoutes />}>
          <Route path="profile" element={<Profile />} />
          <Route path="editprofile/:profid" element={<EditProfile />} />
          <Route path="library" element={<Library />} />
          <Route path="library/:bookid" element={<Singlebook />} />
          <Route path="genre" element={<AllGenre />} />
          <Route path="genre/:bookgenre" element={<GenreBooks />} />
          <Route path="author" element={<AllAuthor />} />
          <Route path="author/:bookauthor" element={<AuthorBooks />} />
          <Route path="download" element={<Download />} />
          <Route path="subscribe" element={<Subscribe />} />
        </Route>
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
      <Footer />
    </Router>
  )
}

export default Routing