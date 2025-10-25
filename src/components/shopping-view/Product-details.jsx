import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog"
import { Button } from "../ui/button"
import { Separator } from "../ui/separator"
import { Avatar, AvatarFallback } from "../ui/avatar"
import { StarIcon } from "lucide-react"
import { Input } from "../ui/input"
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "sonner"
import { setProductDetails } from "@/store/shop/products-slice"
import { Label } from "@radix-ui/react-dropdown-menu"
import StarRatingComponent from "../common/Stat-Rating"
import { useEffect, useState } from "react"
import { addReview, getReview } from "@/store/shop/review-slice"

const ProductDetails = ({ open, setOpen, productDetails }) => {

    const [reviewMsg, setReviewMsg] = useState("")
    const [rating, setRating] = useState(0)
    const dispatch = useDispatch()
    const { user } = useSelector(state => state.auth)
    const { cartItems } = useSelector(state => state.shopCart)
    const { reviews } = useSelector(state => state.shopReview)


    const handleRatingChange = (getRating) => {
        setRating(getRating)
    }


    const handleAddToCart = (getCurrentProductId, getTotalStock) => {
        // console.log(getCurrentProductId);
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
        dispatch(addToCart({ userId: user?.id, productId: getCurrentProductId, quantity: 1 }))
            .then(data => {
                if (data?.payload?.success) {
                    dispatch(fetchCartItems(user?.id));
                    toast(`Product is added to cart`)
                }
            })
    }

    const handleDialogClose = () => {
        setOpen(false);
        dispatch(setProductDetails())
    }

    const handleAddReview = () => {
        dispatch(addReview({
            productId: productDetails?._id,
            userId: user?.id,
            userName: user?.userName,
            reviewMessage: reviewMsg,
            reviewValue: rating
        })).then(data => {
            // console.log(data);
            if (data?.payload?.success) {
                setRating(0)
                setReviewMsg('')
                dispatch(getReview(productDetails?._id))
                toast("Review added successfully")
            }
        })
    }

    useEffect(() => {
        if (productDetails !== null)
            dispatch(getReview(productDetails?._id))
    }, [productDetails])

    let averageReview = reviews && reviews.length > 0 ?
        reviews.reduce((sum, reviewItem) => sum + reviewItem.reviewValue, 0) / reviews.length
        : 0
    // console.log(reviews);

    return (
        <Dialog open={open} onOpenChange={handleDialogClose} >
            <DialogContent className="grid grid-cols-2 gap-8 sm:p-12 max-w-[90vw] sm:max-w-[80vw] lg:max-w-[70vw] h-[95vh] overflow-y-scroll">
                <div className="relative overflow-hidden rounded-lg border">
                    <img
                        src={productDetails?.image}
                        alt={productDetails?.title}
                        width={600}
                        height={600}
                        className="aspect-square w-full object-cover"
                    />
                </div>
                <div className="">
                    <h1 className="text-3xl font-extrabold">{productDetails?.title}</h1>
                    <p className="text-muted-foreground text-lg mb-5 mt-4">{productDetails?.description}</p>
                    <div className="flex items-center justify-between">
                        <p className={`text-3xl font-bold text-primary ${productDetails?.salePrice > 0 ? 'line-through' : ""}`}>$ {productDetails?.price}</p>
                        {
                            productDetails?.salePrice > 0 ? <p className="text-2xl font-bold text-muted-foreground">$ {productDetails?.salePrice}</p> : null
                        }
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="flex item-center gap-0.5">
                            <StarRatingComponent rating={averageReview} />
                        </div>
                        <span className="text-muted-foreground">{averageReview.toFixed(2)}</span>
                    </div>
                    <div className="mt-4 mb-5">
                        {
                            productDetails?.totalStock === 0 ? (
                                <Button
                                    className="w-full opacity-60 cursor-not-allowed"
                                    onClick={() => handleAddToCart(productDetails?._id)}
                                >
                                    Out of Stock
                                </Button>
                            ) : (
                                <Button
                                    className="w-full"
                                    onClick={() => handleAddToCart(productDetails?._id, productDetails?.totalStock)}
                                >
                                    Add to cart
                                </Button>
                            )
                        }

                    </div>
                    <Separator />
                    <div className="max-h-[300px] overflow-auto">
                        <h2 className="text-xl font-bold mb-4">Reviews</h2>
                        <div className="grid gap-6">
                            {
                                reviews && reviews.length > 0 ?
                                    reviews.map(reviewItem =>
                                        <div className="flex gap-4">
                                            <Avatar className="w-10 h-10 border">
                                                <AvatarFallback>{reviewItem?.userName[0].toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <div className="grid gap-1">
                                                <div className="flex items-center gap-2">
                                                    <h3 className="font-bold">{reviewItem?.userName}</h3>
                                                </div>
                                                <div className="flex item-center gap-0.5">
                                                    <StarRatingComponent rating={reviewItem?.reviewValue} />
                                                </div>
                                                <p className="text-muted-foreground">{reviewItem?.reviewMessage}</p>
                                            </div>
                                        </div>
                                    ) : <h3>No Reviews</h3>
                            }
                        </div>
                        <div className="mt-10 flex flex-col gap-2">
                            <Label>Write a review</Label>
                            <div className="flex gap-1">
                                <StarRatingComponent rating={rating} handleRatingChange={handleRatingChange} />
                            </div>
                            <Input name='reviewMsg' value={reviewMsg} onChange={(event) => setReviewMsg(event.target.value)} placeholder="write a review..." />
                            <Button
                                disabled={reviewMsg.trim() === ''}
                                onClick={handleAddReview}
                            >
                                Submit
                            </Button>
                        </div>
                    </div>
                </div>

                <DialogTitle />
                <DialogDescription />

            </DialogContent>
        </Dialog>
    )
}

export default ProductDetails
