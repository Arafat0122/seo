import { createBrowserRouter } from "react-router-dom";
import Root from "../Layout/Root";
import Home from "../Pages/Home/Home";
import ScrollToTop from "./ScrollToTop";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <>
            <ScrollToTop />
            <Root />
        </>,
        errorElement: <Error />,
        children: [
            {
                path: "/",
                element: <Home />
            },
        ]
    },
]);