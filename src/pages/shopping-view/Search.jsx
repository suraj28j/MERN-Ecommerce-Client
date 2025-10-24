import ProductDetails from "@/components/shopping-view/Product-details"
import ShoppingProducTile from "@/components/shopping-view/Product-tile"
import { Input } from "@/components/ui/input"
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice"
import { fetchProductDetails } from "@/store/shop/products-slice"
import { getSearchResult, resetSearchResult } from "@/store/shop/search-slice"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useSearchParams } from "react-router-dom"
import { toast } from "sonner"

const SearcProducts = () => {
    const [keyword, setKeyword] = useState('')
    const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
    const { productDetails } = useSelector(state => state.shopProducts)
    const [searchParams, setSearchParams] = useSearchParams()
    const { searchResult } = useSelector(state => state.shopSearch);
    const { cartItems } = useSelector(state => state.shopCart)
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth)

    const handleAddToCart = (getCurrentProductId, getTotalStock) => {
        // console.log(getCurrentProductId);
        // console.log("cartItems : ", cartItems);

        let getCartItems = cartItems.items || [];

        if (getCartItems.length) {
            const indexOfCurrentItem = getCartItems.findIndex(item => item.productId === getCurrentProductId)
            if (indexOfCurrentItem > -1) {
                const getQuantity = getCartItems[indexOfCurrentItem].quantity;
                if (getQuantity + 1 > getTotalStock) {
                    toast(`Only ${getQuantity} quantity can be added for this item`)
                    return;
                }
            }
        }
        dispatch(
            addToCart({
                userId: user?.id,
                productId: getCurrentProductId,
                quantity: 1
            })
        ).then(data => {
            if (data?.payload?.success) {
                dispatch(fetchCartItems(user?.id));
                toast(`Product is added to cart`)
            }
        })
    }


    useEffect(() => {
        if (keyword && keyword.trim() !== "" && keyword.trim().length > 3) {
            setTimeout(() => {
                setSearchParams(new URLSearchParams(`?keyword=${keyword}`))
                dispatch(getSearchResult(keyword))
            }, 1000)
        } else {
            setSearchParams(new URLSearchParams(`?keyword=${keyword}`))
            dispatch(resetSearchResult())
        }
    }, [keyword])

    const handleGetProductDetails = (getCurrentProductId) => {
        dispatch(fetchProductDetails(getCurrentProductId));
    }

    useEffect(() => {
        if (productDetails !== null)
            setOpenDetailsDialog(true)
    }, [productDetails])

    return (
        <div className="container mx-auto md:px-6 px-4 py-8">
            <div className="flex justify-center mb-8">
                <div className="w-full flex items-center">
                    <Input
                        className="py-6"
                        placeholder='Search Products...'
                        name='keyword'
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />
                </div>
            </div>
            {
                !searchResult.length ?
                    <h2 className="text-5xl font-extrabold">No result found</h2>
                    : null
            }
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {
                    searchResult.map(item =>
                        <ShoppingProducTile
                            key={item?._id}
                            product={item}
                            handleAddToCart={handleAddToCart}
                            handleGetProductDetails={handleGetProductDetails}
                        />
                    )
                }
            </div>
            <ProductDetails
                open={openDetailsDialog}
                setOpen={setOpenDetailsDialog}
                productDetails={productDetails}
            />
        </div>
    )
}

export default SearcProducts
