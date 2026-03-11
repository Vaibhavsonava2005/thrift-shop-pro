
import { formatInr } from "@/lib/format";

export default function ProductCard({ product, onAdd }: { product: any; onAdd: () => void; }) {
  return (
    <div className="card overflow-hidden">
      <img src={product.imageUrl} alt={product.name} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="mb-1 text-lg font-semibold">{product.name}</h3>
        <p className="mb-3 text-sm opacity-75 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-semibold">{formatInr(product.priceCents)}</span>
          <button className="btn btn-primary" onClick={onAdd}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}