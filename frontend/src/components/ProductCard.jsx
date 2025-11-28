import { LucideEdit, Trash2Icon } from "lucide-react";
import {Link} from "react-router-dom";
import { useProductStore } from "../store/useProductStore";

function ProductCard({ product }) {

  const { deleteProduct } = useProductStore()
  return (
    <div className="card bg-base-100 w-82 shadow-xl hover:shadow-2xl transition-shadow duration-300">
      <figure className="relative pt-[56%]">
        <img
          src={product.image}
          alt={product.name}
          className="absolute top-0 left-0 w-full h-full object-cover object-center"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title text-lg font-semibold">{product.name}</h2>
        <p className="text-xl font-bold text-primary">
          ${Number(product.price).toFixed(2)}
        </p>

        <p className="text-md text-zinc-400">
          {product.description}
        </p>

        <div className="card-actions justify-end mt-2">
          <Link
            to={`/product/${product.id}`}
            className="btn btn-sm btn-info px-4 btn-outline"
          >
            <LucideEdit className="size-4" />
          </Link>

          <button className="btn btn-sm px-4 btn-error btn-outline" onClick={()=>deleteProduct(product.id)}>
            <Trash2Icon className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
