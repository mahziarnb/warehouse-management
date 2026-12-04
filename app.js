
const products = [
  { id: 1,  name: "Laptop Pro 14",     category: "electronics", price: 54000000, stock: 3,  tags: ["imported", "popular", "warranty"] },
  { id: 2,  name: "USB-C Cable 1m",    category: "electronics", price: 180000,   stock: 0,  tags: ["essential", "cheap"] },
  { id: 3,  name: "Wireless Mouse",    category: "electronics", price: 980000,   stock: 14, tags: ["popular", "sale", "sale"] },
  { id: 4,  name: "Mechanical Keyboard",category:"electronics", price: 3200000,  stock: 5,  tags: ["gaming", "imported"] },
  { id: 5,  name: "Power Bank 20k",    category: "electronics", price: 1650000,  stock: 2,  tags: ["travel", "popular"] },

  { id: 6,  name: "T-Shirt Basic",     category: "clothing",    price: 690000,   stock: 22, tags: ["summer", "sale"] },
  { id: 7,  name: "Jeans Classic",     category: "clothing",    price: 1750000,  stock: 0,  tags: ["popular"] },
  { id: 8,  name: "Jacket Winter",     category: "clothing",    price: 4100000,  stock: 1,  tags: ["winter", "imported"] },
  { id: 9,  name: "Sneakers Run",      category: "clothing",    price: 2950000,  stock: 6,  tags: ["sport", "popular", "new"] },
  { id: 10, name: "Socks Pack (3)",    category: "clothing",    price: 210000,   stock: 35, tags: [] },

  { id: 11, name: "Rice 10kg",         category: "grocery",     price: 690000,   stock: 18, tags: ["essential"] },
  { id: 12, name: "Milk 1L",           category: "grocery",     price: 98000,    stock: 2,  tags: ["daily", "fresh"] },
  { id: 13, name: "Coffee Beans 250g", category: "grocery",     price: 520000,   stock: 7,  tags: ["imported", "popular"] },
  { id: 14, name: "Chocolate Bar",     category: "grocery",     price: 0,        stock: 10, tags: ["gift", "promo"] },
  { id: 15, name: "Canned Tuna",       category: "grocery",     price: 165000,   stock: 4,  tags: ["essential", "sale"] },

  { id: 16, name: "Notebook A5",       category: "stationery",  price: 120000,   stock: 50, tags: ["school", "popular"] },
  { id: 17, name: "Pen (Blue)",        category: "stationery",  price: 45000,    stock: 0,  tags: ["school", "essential"] },
  { id: 18, name: "Backpack",          category: "stationery",  price: 1350000,  stock: 9,  tags: ["school", "travel", "sale"] },
  { id: 19, name: "Highlighter Set",   category: "stationery",  price: 260000,   stock: 3,  tags: ["school"] },
  { id: 20, name: "Desk Organizer",    category: "stationery",  price: 540000,   stock: 6,  tags: ["office", "new"] }
];



products.forEach( product => {
    if(product.stock === 0) {
        product.isAvailble = false
    }else{
        product.isAvailble = true
    }
})

//Warehouse report
const warehouseStock = products => {
    const warehouseStock =
    products.map( product => product.price)
    .reduce( (totalPrice , itemPrice) => {
        return totalPrice + itemPrice
    },0)
    return warehouseStock
}


const averageProductsPrice = products => {
    const listItemPrice = products.map(product => product.price)
    const totalPrice = listItemPrice.reduce((totalPrice , itemPrice) => totalPrice + itemPrice ,0)
    return totalPrice / (listItemPrice.length)
}


const highestPrice = (products) => {
    const highestPrice = 0
    const listItemPrice =
    products.map( product => product.price)
    listItemPrice.forEach(itemPrice => {
        if(itemPrice > highestPrice) {
            highestPrice = itemPrice
        }
    })
    return highestPrice
}


// Filter and search
const lowStock = (products) => {
    const lowStock =
    products.filter( product => product.stock < 5)
    .map(product => product.name)
     return lowStock
}



const categoryElectronicsItem = products.filter(product =>  product.category === 'electronics')
const categoryClothingItem = products.filter(product => product.category === 'clothing')
const categoryGroceryItem = products.filter(product => product.category === 'grocery')
const categoryStationeryItem = products.filter(product => product.category === 'stationery')


const searchByTag = tag => searching(products , tag)
const searching = (products , tag) => {
    const productsSearchedByTag = []
    const productsId = []
    products.forEach(product => {
        if((product.tags).includes(tag) && !productsId.includes(product.id)) {
                productsSearchedByTag.push(product)
                productsId.push(product.id)
        }
})
    return productsSearchedByTag
}

// Change and transformation
const productsNameList = products => {
    const productsNameList = []
    products.forEach(product => productsNameList.push(product.name))
    return productsNameList
}


 const applyDiscount = (category , discount) => {
        const categoryItem = products.filter(product => product.category === category)
        const  newCategoryItem = categoryItem.map(product =>{
            const newItem = {...product}
            newItem.price = newItem.price - (newItem.price * (discount / 100))
            return newItem
        })
        return newCategoryItem
}

// Sorting
const sortByPrice = () => {
    const productsSorted = products.toSorted((a,b) => a.price - b.price)
    return productsSorted
}

const sortByName = () => {
    const productsSorted = products.toSorted((a,b) => a.name.localeCompare(b.name , 'en' , {sensitivity : 'base'}));
    return productsSorted
}
