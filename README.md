# Warehouse Management System (Console Edition)

A pure **Vanilla JavaScript** inventory and warehouse management engine built to practice functional array methods (`map`, `filter`, `reduce`, `forEach`, `toSorted`), immutable state transformations, and data querying directly inside the browser's Developer Console.

🔗 **[Open Live App](https://warehouse-management-red.vercel.app/)**

> **How to Use:** Since this project is purely logic-driven with no DOM interface, open the live link above, press **`F12`** (or **`Ctrl + Shift + J`** / **`Cmd + Option + J`**) to open your browser's **Console**, and run any of the functions or variables listed below.

---

### 📸 Preview

<img width="2752" height="1536" alt="Gemini_Generated_Image_qwooq9qwooq9qwoo" src="https://github.com/user-attachments/assets/8fbdc320-8d5a-4abd-93a0-41ccf1231ca0" />

---

### 🛠 Tech Stack

![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

---

### 📋 Available Console Commands

#### 1. Warehouse Analytics & Reports
| Command | Input | Description |
| :--- | :--- | :--- |
| `warehouseStock(products)` | `products` array | Calculates the total price value of all items in the warehouse. |
| `averageProductsPrice(products)` | `products` array | Computes the average price across all catalog products. |
| `highestPrice(products)` | `products` array | Finds and returns the highest product price in the inventory. |

#### 2. Filtering & Search
| Command | Input / Example | Description |
| :--- | :--- | :--- |
| `lowStock(products)` | `products` array | Returns the names of products with fewer than 5 units in stock (`stock < 5`). |
| `searchByTag(tag)` | `searchByTag("sale")` | Searches and returns unique products matching a specific tag (e.g., `"summer"`, `"sale"`, `"imported"`). |
| `categoryElectronicsItem` | *(Variable)* | Pre-filtered list of all products in the `electronics` category. |
| `categoryClothingItem` | *(Variable)* | Pre-filtered list of all products in the `clothing` category. |
| `categoryGroceryItem` | *(Variable)* | Pre-filtered list of all products in the `grocery` category. |
| `categoryStationeryItem` | *(Variable)* | Pre-filtered list of all products in the `stationery` category. |

#### 3. Data Transformation & Pricing
| Command | Input / Example | Description |
| :--- | :--- | :--- |
| `productsNameList(products)` | `products` array | Extracts and returns an array containing only the names of all products. |
| `applyDiscount(category, discount)` | `applyDiscount("electronics", 20)` | Immutably applies a percentage discount to all items within a target category and returns the updated list. |

#### 4. Non-Mutating Sorting
| Command | Input | Description |
| :--- | :--- | :--- |
| `sortByName()` | *None* | Returns a new array of products sorted alphabetically by name (`A–Z`). |
| `sortByPrice()` | *None* | Returns a new array of products sorted by price from lowest to highest. |

---

### 🚀 Run Locally

```bash
git clone [https://github.com/mahziarnb/warehouse-management.git](https://github.com/mahziarnb/warehouse-management.git)
cd warehouse-management
# Open index.html in your browser and open DevTools Console (F12)
```
