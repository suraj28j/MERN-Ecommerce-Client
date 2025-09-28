export const registerFormControls = [
    {
        name: "userName",
        label: "User Name",
        placeholder: "Enter your user name",
        componantType: "input",
        type: "text"
    },
    {
        name: "email",
        label: "Email",
        placeholder: "Enter your user email",
        componantType: "input",
        type: "email"
    },
    {
        name: "password",
        label: "Password",
        placeholder: "Enter your user password",
        componantType: "input",
        type: "password"
    }
]

export const loginFormControls = [
    {
        name: "email",
        label: "Email",
        placeholder: "Enter your user email",
        componantType: "input",
        type: "email"
    },
    {
        name: "password",
        label: "Password",
        placeholder: "Enter your user password",
        componantType: "input",
        type: "password"
    }
]


export const addProductFormElements = [
    {
        label: "Title",
        name: "title",
        componentType: "text",
        type: "text",
        placeholder: "Enter product title"
    },
    {
        label: "Description",
        name: "description",
        componentType: "textarea",
        type: "text",
        placeholder: "Enter product description"
    },
    {
        label: "Category",
        name: "category",
        componentType: "select",
        options: [
            { id: "men", label: "Men" },
            { id: "wen", label: "Women" },
            { id: "kids", label: "Kids" },
            { id: "accessories", label: "Accessories" },
            { id: "footwear", label: "Footwear" },
        ]
    },
    {
        label: "Brand",
        name: "brand",
        componentType: "select",
        options: [
            { id: "nike", label: "Nike" },
            { id: "adidas", label: "Adidas" },
            { id: "puma", label: "Puma" },
            { id: "levi", label: "Levi's" },
            { id: "zara", label: "Zara" },
            { id: "h&m", label: "H&M" },
        ]
    },
    {
        label: "Price",
        name: "price",
        componentType: "input",
        type: "number",
        placeholder: "Enter product price"
    },
    {
        label: "Sale Price",
        name: "salePrice",
        componentType: "input",
        type: "number",
        placeholder: "Enter sale price (optional)"
    },
    {
        label: "Total Stock",
        name: "totalStock",
        componentType: "input",
        type: "number",
        placeholder: "Enter total stock"
    },
]