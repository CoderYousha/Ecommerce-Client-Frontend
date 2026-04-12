import MainPage from "../pages/home/MainPage";
import Product from "../pages/home/Product";

function HomeRoutes (){
    return [
        {
            path: "/main",
            element: <MainPage />
        },
        {
            path: "/product/:id",
            element: <Product />
        },
    ];
}

export default HomeRoutes;