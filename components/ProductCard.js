import Link from 'next/link';
import Image from 'next/image';
import { formatRp } from '../lib/data';

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <Link href={`/product/${product.slug}`}>
        <Image src={product.image} alt={product.name} width={600} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
        <div className="card-body">
          <p className="card-category">{product.category}</p>
          <h3>{product.name}</h3>
          {product.description ? <p className="card-desc">{product.description}</p> : null}
          <p className="price">{formatRp(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}
