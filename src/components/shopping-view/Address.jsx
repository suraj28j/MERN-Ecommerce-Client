import { useEffect, useState } from "react"
import CommonForm from "../common/Form"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { addressFormControls } from "@/config"
import { useDispatch, useSelector } from "react-redux"
import { addNewAddress, deleteAddress, editAddress, fetchAllAddress } from "@/store/shop/address-slice"
import AddressCard from "./Address-card"
import { toast } from "sonner"

const initialAddressFormData = {
    address: "",
    city: "",
    phone: "",
    pincode: "",
    notes: ""
}

const Address = ({setCurrentSelectedAddress,selectedId}) => {
    const [formData, setFormData] = useState(initialAddressFormData)
    const [currentEditedId, setCurrentEditedId] = useState(null)
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth)
    const { addressList } = useSelector(state => state.shopAddress)

    const handleManageAddress = (event) => {
        event.preventDefault();

        if (addressList.length >= 2 && currentEditedId === null) {
            setFormData(initialAddressFormData);
            toast("You can add max 3 address only")
            return;
        }

        currentEditedId !== null ? (
            dispatch(editAddress({
                userId: user?.id,
                addressId: currentEditedId,
                formData
            })).then((data) => {
                if (data?.payload?.success) {
                    dispatch(fetchAllAddress(user?.id))
                    setCurrentEditedId(null)
                    setFormData(initialAddressFormData)
                    toast('Address Updated Successfully')
                }
            })
        ) : (
            dispatch(addNewAddress({
                ...formData,
                userId: user?.id
            })).then(data => {
                if (data?.payload?.success) {
                    dispatch(fetchAllAddress(user?.id))
                    setFormData(initialAddressFormData)
                    toast('Address Added Successfully')
                }
            })
        )
    }
    
    const handleEditAddress = (getCurrentAddress) => {
        setCurrentEditedId(getCurrentAddress?._id)
        setFormData({
            ...formData,
            address: getCurrentAddress?.address,
            city: getCurrentAddress?.city,
            phone: getCurrentAddress?.phone,
            pincode: getCurrentAddress?.pincode,
            notes: getCurrentAddress?.notes
        })
    }
    
    const handleDeleteAddress = (getCurrentAddress) => {
        // console.log(getCurrentAddress);
        dispatch(deleteAddress({ userId: user?.id, addressId: getCurrentAddress._id }))
        .then((data) => {
            if (data?.payload?.success) {
                dispatch(fetchAllAddress(user?.id))
                toast('Address Deleted Successfully')
                }
            })

    }

    const isFormValid = () => {
        return Object.keys(formData).map(key => formData[key] !== '').every(item => item)
    }

    useEffect(() => {
        dispatch(fetchAllAddress(user?.id))
    }, [dispatch])

    // console.log(addressList);

    return (
        <Card>
            <div className="mb-5 p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {
                    addressList && addressList.length > 0 ?
                        addressList.map(singleAddressItem =>
                            <AddressCard
                                addressInfo={singleAddressItem}
                                handleDeleteAddress={handleDeleteAddress}
                                handleEditAddress={handleEditAddress}
                                key={singleAddressItem._id}
                                setCurrentSelectedAddress = {setCurrentSelectedAddress}
                                selectedId = {selectedId}
                            />
                        ) : null
                }
            </div>
            <CardHeader>
                <CardTitle>
                    {
                        currentEditedId !== null ? "Edit Address" : "Add New Address"
                    }
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <CommonForm
                    formControls={addressFormControls}
                    formData={formData}
                    setFormData={setFormData}
                    buttonText={
                        currentEditedId !== null ? "Edit" : "Add"
                    }
                    onSubmit={handleManageAddress}
                    isButtonDisable={!isFormValid()}
                />
            </CardContent>
        </Card>
    )
}

export default Address
