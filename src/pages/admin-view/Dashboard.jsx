import ProductImageUpload from '@/components/admin-view/Image-upload'
import { Button } from '@/components/ui/button'
import { addFeatureImage, getFeatureImage } from '@/store/common-slice'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const AdminDashboard = () => {
  const [imageFile, setImageFile] = useState(null)
  const [uploadedImageUrl, setUploadedImageUrl] = useState("")
  const [imageLoadingState, setImageLoadingState] = useState(false)
  const { featureImgaeList } = useSelector(state => state.commonFeature)
  const dispatch = useDispatch()

  // console.log(uploadedImageUrl);

  const handleUploadFeatureImage = () => {
    dispatch(addFeatureImage(uploadedImageUrl))
      .then((data) => {
        // console.log(data);
        if (data?.payload?.success) {
          dispatch(getFeatureImage())
        }

      })
  }

  useEffect(() => {
    dispatch(getFeatureImage())
  }, [dispatch])

  console.log(featureImgaeList);


  return (
    <div>
      <h1>Upload Feature Images</h1>
      <ProductImageUpload
        imageFile={imageFile}
        setImageFile={setImageFile}
        uploadedImageUrl={uploadedImageUrl}
        setUploadedImageUrl={setUploadedImageUrl}
        setImageLoadingState={setImageLoadingState}
        imageLoadingState={imageLoadingState}
        isCustomStyling={true}
      // isEditMode={currentEditedId !== null}
      />
      <Button
        className="mt-5 w-full"
        onClick={handleUploadFeatureImage}
      >
        Upload
      </Button>
      <div className='flex flex-col gap-4 mt-5'>
        {
          featureImgaeList && featureImgaeList.length > 0 ?
            featureImgaeList.map(featureImgItem =>
              <div className="relative">
                <img
                  src={featureImgItem?.image}
                  alt={featureImgItem?.title}
                  className="w-full h-[300px] object-cover rounded-t-lg"
                />
              </div>
            ) : null
        }
      </div>
    </div>
  )
}

export default AdminDashboard
