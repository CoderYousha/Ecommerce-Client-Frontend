import Orders from "../pages/order/Orders";

function OrderRoutes (){
    return [
        {
            path: "/orders",
            element: <Orders />,
        }
    ];
}

export default OrderRoutes;