import Address from "@/components/shopping-view/Address"
import img from "../../assets/account.jpg"
import { useDispatch, useSelector } from "react-redux"
import UserCartItemsContent from "@/components/shopping-view/Cart-items-content"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { createNewOrder } from "@/store/shop/order-slice"
import { toast } from "sonner"

const ShoppingCheckout = () => {
  const { cartItems } = useSelector(state => state.shopCart)
  const { user } = useSelector(state => state.auth)
  const { approvalURL } = useSelector(state => state.shopOrder);

  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isPaymentStart, setIsPaymentStart] = useState(false)

  const dispatch = useDispatch();

  let totalCartAmmount = cartItems && cartItems.items && cartItems.items.length > 0 ?
    cartItems.items.reduce((acc, curr) => acc + (curr?.salePrice > 0 ? curr?.salePrice : curr?.price) * curr?.quantity, 0)
    : 0;

  const handleInitiatePaypalPayment = () => {

    if (cartItems.length === 0) {
      toast("Your cart is empty.Please add items to proceed")
      return;
    }

    if (currentSelectedAddress === null) {
      toast("Please select one address to proceed")
      return;
    }

    const orderData = {
      userId: user?.id,
      cartId: cartItems?._id,
      cartItems: cartItems.items.map(singleCartItem => ({
        productId: singleCartItem?.productId,
        title: singleCartItem?.title,
        image: singleCartItem?.image,
        price: singleCartItem?.salePrice > 0 ? singleCartItem?.salePrice : singleCartItem?.price,
        quantity: singleCartItem?.quantity
      })),
      addressInfo: {
        addressId: currentSelectedAddress?._id,
        address: currentSelectedAddress?.address,
        city: currentSelectedAddress?.city,
        pincode: currentSelectedAddress?.pincode,
        phone: currentSelectedAddress?.phone,
        notes: currentSelectedAddress?.notes
      },
      orderStatus: 'pending',
      paymentMethod: "paypal",
      paymentStatus: 'pending',
      totalAmount: totalCartAmmount,
      orderDate: new Date(),
      orderupdateDate: new Date(),
      paymentId: '',
      payerId: ''
    }

    dispatch(createNewOrder(orderData)).then((data) => {
      console.log(data);
      if (data?.payload?.success) {
        setIsPaymentStart(true)
      } else {
        setIsPaymentStart(false)
      }
    })
  }

  if (approvalURL) {
    window.location.href = approvalURL;
  }

  // console.log(currentSelectedAddress);
  // console.log(cartItems);


  return (
    <div className='flex flex-col'>
      <div className='relative h-[300px] w-full overflow-hidden'>
        <img
          src={img}
          alt="account-image"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 p-5">
        <Address
          setCurrentSelectedAddress={setCurrentSelectedAddress}
          selectedId={currentSelectedAddress}
        />
        <div className="flex flex-col gap-4">
          {
            cartItems && cartItems.items && cartItems.items.length > 0 ?
              cartItems.items.map(item => <UserCartItemsContent cartItem={item} key={item.productId} />)
              : null
          }
          <div className="mt-8 space-y-4 ">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">$ {totalCartAmmount}</span>
            </div>
          </div>
          <Button
            className="mt-4 w-full"
            onClick={handleInitiatePaypalPayment}
          >
            {
              isPaymentStart ? 'Processing Paypal Payment...' : 'Checkout with Paypal'
            }
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ShoppingCheckout
