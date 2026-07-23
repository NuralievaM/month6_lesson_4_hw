export const calculateTotalPrice = (cart) => {
    return cart.reduce((total, item) => {
        return total + item.product.price * item.quantity
    }, 0)
}