import { createBrowserRouter } from "react-router";
import BooksLayOut from "../BooksLayOut/BooksLayOut";
import Home from "../../Pages/Home/Home";
import Books from "../../Pages/Books/Books";
import AuthLayOut from "../../Auth/AuthLayOut";
import Login from "../../Pages/Login/Login";
import SignUp from "../../Pages/SignUp/SignUp";
import Profile from "../../Pages/Profile/Profile";
import PrivateRoutes from "../PrivateRoutes/PrivateRoutes";
import BookDetails from "../../Pages/LatestBooks/BookDetails/BookDetails";
import CreatBook from "../../Pages/CreatBook/CreatBook";
import MyBids from "../../Pages/My-Bids/MyBids";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <BooksLayOut></BooksLayOut>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/books",
        element: <Books></Books>,
      },
      {
        path: "/bookDetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/books/${params.id}`),
        element: <BookDetails></BookDetails>,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoutes>
            <Profile></Profile>
          </PrivateRoutes>
        ),
      },
      {
        path: "/creatBook",
        element: <CreatBook></CreatBook>,
      },
      {
        path: "/myBids",
        element: <MyBids></MyBids>,
      },

    ],
  },
  {
    path: "/auth",
    element: <AuthLayOut></AuthLayOut>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/signUp",
        element: <SignUp></SignUp>,
      },
    ],
  },
]);
