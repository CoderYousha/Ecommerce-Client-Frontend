import Location from "../pages/location/Location";
import Notifications from "../pages/notification/Notifications";

function NotificationRoutes (){
    return [
        {
            path: "/notifications",
            element: <Notifications />
        },
    ];
}

export default NotificationRoutes;