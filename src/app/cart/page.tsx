import { CartView } from "./cart-view";

export default function CartPage() {
    return (
        <div className="container py-8 md:py-12">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Shopping Cart</h1>
            <CartView />
        </div>
    )
}
