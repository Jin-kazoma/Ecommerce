// import { Link } from 'react-router-dom'

// {/* featured cards - highlight card*/}

// function PhoneCard({ product }) {
//   return (
//     <Link to={`/product/${product.id}`} className='phone-card'>
//       <img src={product.image} alt={product.name} />
//       <span className='badge'>{product.romType}</span>
//       <h3>{product.name}</h3>
//       <p className='specs'>{product.ram}GB / {product.storage}GB</p>
//       <p className='price'>₱{product.price}</p>
//     </Link>
//   )
// }

// export default PhoneCard
// import { Link } from 'react-router-dom'
// import { useCart } from '../../context/CartContext'
// import { formatPrice } from '../../utils/formatPrice'

// function PhoneCard({ product }) {
//   const { addToCart } = useCart()
//   const onSale = Boolean(product.oldPrice)

//   const handleQuickAdd = (e) => {
//     e.preventDefault() // stop the card link from opening the product page
//     addToCart(product, product.colors[0])
//   }

//   return (
//     <Link to={`/product/${product.id}`} className='phone-card'>
//       <div className='phone-card__media'>
//         <img src={product.image} alt={product.name} />

//         {onSale && !product.soldOut && (
//           <span className='tag tag--sale'>SAVE {formatPrice(product.oldPrice - product.price)}</span>
//         )}
//         {product.soldOut && <span className='tag tag--soldout'>SOLD OUT</span>}

//         {!product.soldOut && (
//           <button className='quick-add' onClick={handleQuickAdd}>
//             Quick add &nbsp;+
//           </button>
//         )}
//       </div>

//       <div className='phone-card__details'>
//         <h3>{product.name}</h3>
//         <p className='phone-card__specs'>{product.ram}GB / {product.storage}GB</p>
//         <div className='phone-card__row'>
//           <div className='phone-card__prices'>
//             <span className='phone-card__price'>{formatPrice(product.price)}</span>
//             {onSale && <span className='price-old'>{formatPrice(product.oldPrice)}</span>}
//           </div>
//           <span className='rom-badge'>{product.romType}</span>
//         </div>
//       </div>
//     </Link>
//   )
// }

// export default PhoneCard

// import { Link } from 'react-router-dom'
// import { useCart } from '../../context/CartContext'
// import { formatPrice } from '../../utils/formatPrice'

// function PhoneCard({ product }) {
//   const { addToCart } = useCart()

//   // API shape: product_id, base_price, brand, rom_type, total_stock, variant_count
//   const id = product.product_id || product.id
//   const price = product.base_price ?? product.price ?? 0
//   const brand = product.brand || ''
//   const romType = product.rom_type || product.romType || ''
//   const stock = product.total_stock ?? (product.soldOut ? 0 : 1)
//   const soldOut = stock === 0 || product.soldOut

//   const handleQuickAdd = (e) => {
//     e.preventDefault()
//     if (soldOut || !product.variants?.length) return
//     // Quick-add the first in-stock variant
//     const v = product.variants.find(x => x.stock_qty > 0)
//     if (!v) return
//     addToCart(product, v.color, 1, v)
//   }

//   return (
//     <Link to={`/product/${id}`} className='phone-card'>
//       <div className='phone-card__media'>
//         {product.image ? (
//           <img src={product.image} alt={product.name} />
//         ) : (
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', color: '#999' }}>
//             {product.name}
//           </div>
//         )}

//         {soldOut && <span className='tag tag--soldout'>SOLD OUT</span>}

//         {!soldOut && product.variants?.length > 0 && (
//           <button className='quick-add' onClick={handleQuickAdd}>
//             Quick add &nbsp;+
//           </button>
//         )}
//       </div>

//       <div className='phone-card__details'>
//         <h3>{product.name}</h3>
//         <p className='phone-card__specs muted'>{brand}</p>
//         <div className='phone-card__row'>
//           <div className='phone-card__prices'>
//             <span className='phone-card__price'>{formatPrice(price)}</span>
//           </div>
//           {romType && <span className='rom-badge'>{romType}</span>}
//         </div>
//       </div>
//     </Link>
//   )
// }

// export default PhoneCard

// import { Link } from "react-router-dom";
// import { useCart } from "../../context/CartContext";
// import { formatPrice } from "../../utils/formatPrice";

// function PhoneCard({ product }) {
//   const { addToCart } = useCart();

//   // API data shape
//   const id = product.product_id || product.id;
//   const price = product.base_price ?? product.price ?? 0;
//   const brand = product.brand || "";
//   const romType = product.rom_type || product.romType || "";
//   const stock = product.total_stock ?? (product.soldOut ? 0 : 1);
//   const soldOut = stock === 0;

//   const handleQuickAdd = (e) => {
//     e.preventDefault();
//     if (soldOut || !product.variants?.length) return;
//     const v = product.variants.find((x) => x.stock_qty > 0);
//     if (!v) return;
//     addToCart(
//       {
//         id: product.product_id || product.id,
//         name: product.name,
//         image: "",
//         price: v.price,
//         romType: product.rom_type || product.romType,
//       },
//       v.color,
//       1,
//       v,
//     );
//   };

//   return (
//     <Link to={`/product/${id}`} className="phone-card">
//       <div className="phone-card__media">
//         {product.image ? (
//         <img src={product.image_path} alt={product.name} referrerPolicy="no-referrer" />
//         ) : (
//           // <img src={product.image} alt={product.name} />
//           <div
//             style={{
//               width: "100%",
//               height: "200px",
//               background: "#f5f5f5",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               color: "#999",
//             }}
//           >
//             {brand}
//           </div>
//         )}

//         {soldOut && <span className="tag tag--soldout">SOLD OUT</span>}

//         {!soldOut && product.variants?.length > 0 && (
//           <button className="quick-add" onClick={handleQuickAdd}>
//             Quick add &nbsp;+
//           </button>
//         )}
//       </div>

//       <div className="phone-card__details">
//         <h3>{product.name}</h3>
//         <p className="phone-card__specs muted">{brand}</p>
//         <div className="phone-card__row">
//           <div className="phone-card__prices">
//             <span className="phone-card__price">{formatPrice(price)}</span>
//           </div>
//           {romType && <span className="rom-badge">{romType}</span>}
//         </div>
//       </div>
//     </Link>
//   );
// }

// export default PhoneCard;

import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/formatPrice";

function PhoneCard({ product }) {
  const { addToCart } = useCart();

  // API data shape
  const id = product.product_id || product.id;
  const price = product.base_price ?? product.price ?? 0;
  const brand = product.brand || "";
  const romType = product.rom_type || product.romType || "";
  const stock = product.total_stock ?? (product.soldOut ? 0 : 1);
  const soldOut = stock === 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (soldOut || !product.variants?.length) return;
    const v = product.variants.find((x) => x.stock_qty > 0);
    if (!v) return;
    addToCart(
      {
        id: product.product_id || product.id,
        name: product.name,
        image: v.image_path || product.image_path || "",
        price: v.price,
        romType: product.rom_type || product.romType,
      },
      v.color,
      1,
      v,
    );
  };

  return (
    <Link to={`/product/${id}`} className="phone-card">
      <div className="phone-card__media">
        {/* {product.image_path ? (
          <img src={product.image_path} alt={product.name} referrerPolicy="no-referrer" />
        ) : ( */}
        {product.image_path || product.image ? (
          <img
            src={product.image_path || product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "200px",
              background: "#f5f5f5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#999",
            }}
          >
            {brand}
          </div>
        )}

        {soldOut && <span className="tag tag--soldout">SOLD OUT</span>}

        {!soldOut && product.variants?.length > 0 && (
          <button className="quick-add" onClick={handleQuickAdd}>
            Quick add &nbsp;+
          </button>
        )}
      </div>

      <div className="phone-card__details">
        <h3>{product.name}</h3>
        <p className="phone-card__specs muted">{brand}</p>
        <div className="phone-card__row">
          <div className="phone-card__prices">
            <span className="phone-card__price">{formatPrice(price)}</span>
          </div>
          {romType && <span className="rom-badge">{romType}</span>}
        </div>
      </div>
    </Link>
  );
}

export default PhoneCard;
