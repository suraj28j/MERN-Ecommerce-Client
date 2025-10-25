import { Label } from "@radix-ui/react-dropdown-menu"
import { Card, CardContent, CardFooter } from "../ui/card"
import { Button } from "../ui/button"


const AddressCard = ({
    addressInfo,
    handleDeleteAddress,
    handleEditAddress,
    setCurrentSelectedAddress,
    selectedId
}) => {
    return (
        <Card
            onClick={setCurrentSelectedAddress
                ? () => setCurrentSelectedAddress(addressInfo)
                : null
            }
            className={`cursor-pointer border-red-700 ${selectedId?._id === addressInfo?._id ? 'border-red-900 border-[4px]' : 'border-black'}`}
        >
            <CardContent className={`${selectedId === addressInfo?._id ? 'border-black' : ''} grid gap-4 p-4`}>
                <Label>Address : {addressInfo?.address}</Label>
                <Label>City : {addressInfo?.city}</Label>
                <Label>Pincode : {addressInfo?.pincode}</Label>
                <Label>Phone : {addressInfo?.phone}</Label>
                <Label>Notes : {addressInfo?.notes}</Label>
            </CardContent>
            <CardFooter className="flex gap-2 px-3">
                <Button onClick={() => handleEditAddress(addressInfo)}>Edit</Button>
                <Button onClick={() => handleDeleteAddress(addressInfo)}>Delete</Button>
            </CardFooter>
        </Card>
    )
}

export default AddressCard
