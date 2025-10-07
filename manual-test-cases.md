Of course! Here is the test case information formatted into a Markdown-friendly table.

### 🧪 Test Cases for Sauce Demo Application

| Test ID | Test Case Name | Steps | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC001** | Valid Login with Standard User | 1. Navigate to sauce demo<br>2. Enter "standard_user"<br>3. Enter "secret_sauce"<br>4. Click Login | User redirected to products page |
| **TC002** | Invalid Login with Wrong Password | 1. Navigate to sauce demo<br>2. Enter "standard_user"<br>3. Enter "wrong_password"<br>4. Click Login | Error message displayed |
| **TC003** | Locked Out User Login | 1. Enter "locked_out_user"<br>2. Enter "secret_sauce"<br>3. Click Login | Error: "Sorry, this user has been locked out" |
| **TC004** | Sort Products Low to High | 1. Login<br>2. Select "Price (low to high)" from dropdown | Products sorted by ascending price |
| **TC005** | Sort Products High to Low | 1. Login<br>2. Select "Price (high to low)" from dropdown | Products sorted by descending price |
| **TC006** | Add Single Product to Cart | 1. Login<br>2. Click "Add to cart" on any product | Cart badge shows "1" |
| **TC007** | Add Multiple Products to Cart | 1. Login<br>2. Add 3 products to cart | Cart badge shows "3" |
| **TC008** | Remove Product from Cart | 1. Add product<br>2. Go to cart<br>3. Click Remove | Product removed, cart updated |
| **TC009** | Checkout with Valid Data | 1. Add product<br>2. Go to cart<br>3. Checkout<br>4. Fill form<br>5. Continue | Summary page displays correct info |
| **TC010** | Checkout with Missing First Name | 1. Checkout<br>2. Leave first name empty<br>3. Click Continue | Error: "First Name is required" |
| **TC011** | Price Validation in Summary | 1. Complete checkout<br>2. Review summary | Item total + tax = Total price |
| **TC012** | Successful Order Completion | 1. Complete checkout<br>2. Click Finish | "Thank you for your order" displayed |