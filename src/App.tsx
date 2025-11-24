import { useEffect } from "react";
import {
    createBrowserRouter,
    RouterProvider,
    Navigate,
} from "react-router-dom";
import WebFont from "webfontloader";
import "./index.css";
import Layout from "./pages/Layout";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import EarnPage from "./pages/EarnPage";
import OffersPage from "./pages/OffersPage";
import RankPage from "./pages/RankPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true, // This indicates that this is the default route for the parent path
                element: <Navigate to="/home" replace />, // Redirect to /home
            },
            {
                path: "home",
                element: <HomePage />,
            },
            {
                path: "shop",
                element: <ShopPage />,
            },
            {
                path: "earn",
                element: <EarnPage />,
            },
            {
                path: "offers",
                element: <OffersPage />,
            },
            {
                path: "rank",
                element: <RankPage />,
            },
        ],
    },
]);

function App() {
    useEffect(() => {
        WebFont.load({
            google: {
                families: ["Pixelify Sans"],
            },
        });
    }, []);

    return (
        <div id="app" className="relative">
            <RouterProvider router={router} />
        </div>
    );
}

export default App;
