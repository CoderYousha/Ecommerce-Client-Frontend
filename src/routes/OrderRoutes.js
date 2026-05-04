import OrderDetails from "../pages/order/OrderDetails";
import Orders from "../pages/order/Orders";

function OrderRoutes (){
    return [
        {
            path: "/orders",
            element: <Orders />,
        },
        {
            path: "/orders/:id",
            element: <OrderDetails />,
        },
    ];
}

export default OrderRoutes;