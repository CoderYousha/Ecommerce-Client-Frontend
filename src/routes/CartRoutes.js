import Cart from "../pages/cart/Cart";


function CartRoutes (){
    return [
        {
            path: "/cart",
            element: <Cart />
        },
    ];
}

export default CartRoutes;