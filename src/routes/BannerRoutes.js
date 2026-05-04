import BannerDetails from "../pages/banner/BannerDetails";
import Banners from "../pages/banner/Banners";


function BannerRoutes (){
    return [
        {
            path: '/banners',
            element: <Banners />
        },
        {
            path: '/banners/:id',
            element: <BannerDetails />
        },
    ];
}

export default BannerRoutes;