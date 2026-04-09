import MainPage from "../pages/home/MainPage";

function HomeRoutes (){
    return [
        {
            path: "/main",
            element: <MainPage />
        },
    ];
}

export default HomeRoutes;