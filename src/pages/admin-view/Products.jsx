import CommonForm from '@/components/common/Form'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { addProductFormElements } from '@/config'
import { useState } from 'react'
import ProductImageUpload from './Image-upload'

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

    const onSubmit = () => {
    }
    console.log("formData : ", formData);

    return (
        <>
            <div className='mb-5 w-full flex justify-end'>
                <Button onClick={() => setOpenCreatProductDialog(true)}>Add New Product</Button>
            </div>
            <div className='grid gap-4 md:grid-cols-3 lg:grid-clos-4'>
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
