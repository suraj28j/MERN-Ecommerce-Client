import { useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { SheetContent, SheetHeader, SheetTitle, SheetDescription } from "../ui/sheet"
import UserCartItemsContent from "./Cart-items-content"


const UserCartWrapper = ({ cartItems, setOpenCartSheet }) => {
    const navigate = useNavigate();
    let totalCartAmmount = cartItems && cartItems.length > 0 ?
        cartItems.reduce((acc, curr) => acc + (curr?.salePrice > 0 ? curr?.salePrice : curr?.price) * curr?.quantity, 0)
        : 0;
    return (
        <SheetContent className="sm:max-w-md">
            <SheetHeader>
                <SheetTitle>Your Cart</SheetTitle>
                <div className="mt-8 space-y-4">
                    {
                        cartItems && cartItems.length > 0 ? cartItems.map(item => <UserCartItemsContent cartItem={item} />) : null
                    }
                </div>
                <div className="mt-8 space-y-4 ">
                    <div className="flex justify-between">
                        <span className="font-bold">Total</span>
                        <span className="font-bold">$ {totalCartAmmount}</span>
                    </div>
                </div>
                <Button className="w-full mt-6"
                    onClick={() => {
                        navigate('/shop/checkout');
                        setOpenCartSheet(false)
                    }
                    }>Checkout</Button>
                <SheetDescription />
            </SheetHeader>
        </SheetContent>
    )
}

export default UserCartWrapper
