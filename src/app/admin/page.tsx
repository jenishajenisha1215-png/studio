import { ProductForm } from "./product-form";

export default function AdminPage() {
    return (
        <div className="container py-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Add new products to your store.</p>
                </div>
                <ProductForm />
            </div>
        </div>
    );
}
