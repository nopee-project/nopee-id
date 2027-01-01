import Link from 'next/link';
import Image from 'next/image';
import { formatRp, productAlt } from '../lib/data';

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <Link href={`/product/${product.slug}`}>
        <Image src={product.image} alt={productAlt(product)} width={600} height={800} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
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
