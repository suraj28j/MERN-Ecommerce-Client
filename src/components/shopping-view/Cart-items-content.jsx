import React from 'react'
import { Button } from '../ui/button'
import { Minus, Plus, Trash } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { deletCartItem, updateCartQuantity } from '@/store/shop/cart-slice'
import { toast } from 'sonner'

const UserCartItemsContent = ({ cartItem }) => {

  const { user } = useSelector(state => state.auth)
  const dispatch = useDispatch();
  const { cartItems } = useSelector(state => state.shopCart)
  const { productList } = useSelector(state => state.shopProducts)


  const handleCartItemDelete = (getCartitem) => {
    dispatch(deletCartItem({ userId: user?.id, productId: getCartitem?.productId }))
      .then(data => {
        if (data?.payload?.success)
          toast("Cart item is deleted successfully");
      })
  }

  const handleUpdateQuantity = (getCartitem, typeOfAction) => {

    if (typeOfAction === 'plus') {

      let getCartItems = cartItems.items || [];

      if (getCartItems.length) {
        const indexOfCurrentCartItem = getCartItems.findIndex(item => item.productId === getCartitem?.productId)
        
        const getCurrentProductIndex = productList.findIndex(product => product._id === getCartitem?.productId)
        
        const getTotalStock = productList[getCurrentProductIndex].totalStock 

        if (indexOfCurrentCartItem > -1) {
          const getQuantity = getCartItems[indexOfCurrentCartItem].quantity;
          if (getQuantity + 1 > getTotalStock) {
            toast(`Only ${getQuantity} quantity can be added for this item`)
            return;
          }
        }
      }

    }
    dispatch(updateCartQuantity({
      userId: user?.id,
      productId: getCartitem?.productId,
      quantity:
        typeOfAction === 'plus' ?
          getCartitem?.quantity + 1 : getCartitem?.quantity - 1
    })).then(data => {
      if (data?.payload?.success)
        toast("Cart item is updated successfully");
    })
  }
  return (
    <div className='flex items-center space-x-4'>
      <img
        src={cartItem?.image}
        alt={cartItem?.title}
        className="w-20 h-20 rounded object-cover"
      />
      <div className='flex-1'>
        <h3 className='font-extrabold'>{cartItem?.title}</h3>
        <div className='flex items-center gap-2 mt-1'>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={() => handleUpdateQuantity(cartItem, 'minus')}
            disabled={cartItem?.quantity === 1}
          >
            <Minus className='w-4 h-4' />
            <span className='sr-only'>Decrease</span>
          </Button>
          <span className='font-semibold'>{cartItem?.quantity}</span>
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdateQuantity(cartItem, 'plus')}>
            <Plus className='w-4 h-4' />
            <span className='sr-only'>Increase</span>
          </Button>
        </div>
      </div>
      <div className='flex flex-col items-end'>
        <p className='font-semibold'>
          $ {((cartItem?.salePrice > 0 ? cartItem?.salePrice : cartItem?.price) * cartItem?.quantity)}
        </p>
        <Trash
          className='cursor-pointer mt-1'
          size={20}
          onClick={() => handleCartItemDelete(cartItem)}
        />
      </div>

    </div>
  )
}

export default UserCartItemsContent
