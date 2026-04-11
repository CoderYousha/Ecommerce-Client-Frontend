import Favorite from "../pages/favorite/Favorite";

function FavoriteRoutes (){
    return [
        {
            path: "/favorite",
            element: <Favorite />
        },
    ];
}

export default FavoriteRoutes;