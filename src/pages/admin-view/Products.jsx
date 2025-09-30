import CommonForm from '@/components/common/Form'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { addProductFormElements } from '@/config'
import { useEffect, useState } from 'react'
import ProductImageUpload from './Image-upload'
import { useDispatch, useSelector } from 'react-redux'
import { addNewProduct, deleteProduct, editProduct, fetchAllProducts } from '@/store/admin/products-slice'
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
    const [currentEditedId, setCurrentEditedId] = useState(null);
    const { productList } = useSelector(state => state.adminProducts)

    const dispatch = useDispatch()

    const onSubmit = (event) => {
        event.preventDefault();
        currentEditedId !== null ?
            dispatch(editProduct({ id: currentEditedId, formData }))
                .then((data) => {
                    // console.log("Edit : ", data);
                    if (data?.payload?.success) {
                        dispatch(fetchAllProducts())
                        setFormData(initialFormData)
                        setOpenCreatProductDialog(false)
                        setCurrentEditedId(null)
                    }
                })
            :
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

    const handleDelete = (getCurrentProductId) => {
        // console.log(getCurrentProductId);
        dispatch(deleteProduct(getCurrentProductId)).then((data)=>{
            if(data.payload.success){
                dispatch(fetchAllProducts())
            }
        })
    }

    const isFormValid = () => {
        return Object.keys(formData)
            .map((key) => formData[key] !== "")
            .every((item) => item);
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
                        productList.map((productItem) => <AdminProductTile
                            setFormData={setFormData}
                            setCurrentEditedId={setCurrentEditedId}
                            setOpenCreatProductDialog={setOpenCreatProductDialog}
                            product={productItem}
                            key={productItem._id}
                            handleDelete={handleDelete}
                        />
                        ) : null
                }
            </div>
            <Sheet
                open={openCreatProductDialog}
                onOpenChange={() => {
                    setOpenCreatProductDialog(false);
                    setCurrentEditedId(null)
                    setFormData(initialFormData)
                }
                } >
                <SheetContent side="right" className="overflow-auto">
                    <SheetHeader>
                        <SheetTitle>
                            {
                                currentEditedId !== null ? 'Edit Product' : 'Add New Product'
                            }
                        </SheetTitle>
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
                            isEditMode={currentEditedId !== null}
                        />
                        <CommonForm
                            onSubmit={onSubmit} formData={formData}
                            setFormData={setFormData}
                            buttonText={currentEditedId !== null ? "Edit" : "Add"}
                            formControls={addProductFormElements}
                            isButtonDisable={!isFormValid()}
                        >
                        </CommonForm>
                    </div>
                </SheetContent>
            </Sheet>
        </>
    )
}

export default AdminProducts
