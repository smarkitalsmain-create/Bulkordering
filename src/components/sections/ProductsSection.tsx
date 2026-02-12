import { products, type Product } from "@/data/products";
import { Package } from "lucide-react";

interface Props {
  onViewProduct: (product: Product) => void;
}

export default function ProductsSection({ onViewProduct }: Props) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold">Our Products</h1>
        <p className="text-muted-foreground mt-1">Handmade, aesthetic & fully customizable</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-5 space-y-3">
              <h3 className="font-heading font-semibold text-lg">{product.name}</h3>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Package className="h-3.5 w-3.5" /> MOQ: {product.moq}
                </span>
              </div>
              <div className="text-primary font-semibold">Starting: {product.price}</div>
              <button
                onClick={() => onViewProduct(product)}
                className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
