import CommonForm from '@/components/common/Form'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { addProductFormElements } from '@/config'
import { useEffect, useState } from 'react'
import ProductImageUpload from './Image-upload'
import { useDispatch, useSelector } from 'react-redux'
import { addNewProduct, fetchAllProducts } from '@/store/admin/products-slice'
import { toast } from 'sonner'
import AdminProductTile from '@/components/admin-view/Product-tile'

const initialFormData = {
    image: null,
    title: "",
    description: "",
    category: "",
    brand: "",
    price: "",
    salePrice: "",
    totalStock: ""
}

const AdminProducts = () => {
    const [openCreatProductDialog, setOpenCreatProductDialog] = useState(false)

    const [formData, setFormData] = useState(initialFormData)

    const [imageFile, setImageFile] = useState(null)
    const [uploadedImageUrl, setUploadedImageUrl] = useState("")
    const [imageLoadingState, setImageLoadingState] = useState(false)
    const { productList } = useSelector(state => state.adminProducts)

    const dispatch = useDispatch()

    const onSubmit = (event) => {
        event.preventDefault();
        dispatch(addNewProduct({
            ...formData,
            image: uploadedImageUrl
        })).then((data) => {
            console.log(data);
            if (data?.payload.success) {
                dispatch(fetchAllProducts())
                setImageFile(null);
                setFormData(initialFormData);
                setOpenCreatProductDialog(false);
                toast(`Product add successfully`)
            }
        })
    }

    useEffect(() => {
        dispatch(fetchAllProducts());
    }, [dispatch])
    // console.log("productList : ", productList);

    return (
        <>
            <div className='mb-5 w-full flex justify-end'>
                <Button onClick={() => setOpenCreatProductDialog(true)}>Add New Product</Button>
            </div>
            <div className='grid gap-4 md:grid-cols-3 lg:grid-clos-4'>
                {
                    productList && productList.length > 0 ?
                        productList.map((productItem) => <AdminProductTile product={productItem} key={productItem._id} />) : null
                }
            </div>
            <Sheet open={openCreatProductDialog} onOpenChange={() => setOpenCreatProductDialog(false)} >
                <SheetContent side="right" className="overflow-auto">
                    <SheetHeader>
                        <SheetTitle>Add New Product</SheetTitle>
                        <SheetDescription />  {/* Fixed SheetDescription warning */}
                    </SheetHeader>
                    <div className='px-6 mb-6 flex flex-col gap-8'>
                        <ProductImageUpload
                            imageFile={imageFile}
                            setImageFile={setImageFile}
                            uploadedImageUrl={uploadedImageUrl}
                            setUploadedImageUrl={setUploadedImageUrl}
                            setImageLoadingState={setImageLoadingState}
                            imageLoadingState={imageLoadingState}
                        />
                        <CommonForm
                            onSubmit={onSubmit} formData={formData}
                            setFormData={setFormData}
                            buttonText="Add"
                            formControls={addProductFormElements}
                        >
                        </CommonForm>
                    </div>
                </SheetContent>
            </Sheet>
        </>
    )
}

export default AdminProducts
