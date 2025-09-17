import { WishlistItems } from "./wishlist-items";

export default function WishlistPage() {
    return (
        <div className="container py-8 md:py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Your Wishlist</h1>
                <p className="text-muted-foreground mt-1">Products you've saved for later.</p>
            </div>
            <WishlistItems />
        </div>
    )
}
