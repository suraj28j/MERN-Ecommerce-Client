import { useState } from "react"
import CommonForm from "../common/Form"
import { DialogContent } from "../ui/dialog"
import { Label } from "../ui/label"
import { Separator } from "../ui/separator"

const intialFormData = {
    status: ''
}

const handleUpdateStatus = (event) => {
    event.preventDefault()
}

const AdminOrderDetailsView = () => {
    const [formData, setFormData] = useState(intialFormData)
    return (
        <DialogContent className="sm:max-w-[600px]">
            <div className="grid gap-2">
                <div className="flex items-center justify-between mt-6">
                    <p className="font-medium">Order ID</p>
                    <Label>123456</Label>
                </div>
            </div>
            <div className="grid gap-2">
                <div className="flex items-center justify-between mt-2">
                    <p className="font-medium">Order Date</p>
                    <Label>6/10/2025</Label>
                </div>
            </div>
            <div className="grid gap-2">
                <div className="flex items-center justify-between mt-2">
                    <p className="font-medium">Order Status</p>
                    <Label>In Progress</Label>
                </div>
            </div>
            <div className="grid gap-2">
                <div className="flex items-center justify-between mt-2">
                    <p className="font-medium">Order Price</p>
                    <Label>$ 500</Label>
                </div>
            </div>
            <Separator />
            <div className="grid gap-4">
                <div className="grid gap-2">
                    <div className="font-medium">Order Details</div>
                    <ul className="grid gap-3">
                        <li className="flex items-center justify-between">
                            <span>Product One</span>
                            <span>$ 100</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="grid gap-4">
                <div className="grid gap-2">
                    <div className="font-medium">Shiping Info</div>
                    <div className="grid gap-0.5 text-muted-foreground">
                        <span>Jhon Doec</span>
                        <span>Address</span>
                        <span>City</span>
                        <span>Pincode</span>
                        <span>Phone</span>
                        <span>Notes</span>
                    </div>
                </div>
            </div>
            <div className="grid gap-4">
                <CommonForm
                    formControls={[
                        {
                            label: "Order Status",
                            name: "status",
                            componentType: "select",
                            options: [
                                { id: "pending", label: "Pending" },
                                { id: "inProcess", label: "In Process" },
                                { id: "inShipping", label: "In Shipping" },
                                { id: "delivered", label: "Delivered" },
                                { id: "rejected", label: "Rejected" },
                            ]
                        }
                    ]}
                    formData={formData}
                    setFormData={setFormData}
                    buttonText={'Update Order Status'}
                    onSubmit={handleUpdateStatus}
                />
            </div>
        </DialogContent>
    )
}

export default AdminOrderDetailsView
