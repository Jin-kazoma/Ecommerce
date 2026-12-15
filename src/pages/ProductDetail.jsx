// import { useState } from 'react'
// import { useParams, Link } from 'react-router-dom'
// import { products } from '../data/products'
// import { useCart } from '../context/CartContext'
// import PhoneCard from '../components/product/PhoneCard'

// function ProductDetail() {
//   const { id } = useParams()
//   const { addToCart } = useCart()
//   const product = products.find((p) => p.id === Number(id))

//   const [color, setColor] = useState(product ? product.colors[0] : '')
//   const [quantity, setQuantity] = useState(1)

//   if (!product) {
//     return (
//       <>
//         <h2>Phone not found</h2>
//         <Link to='/shop'>Back to shop</Link>
//       </>
//     )
//   }

//   const related = products.filter((p) => p.id !== product.id).slice(0, 4)

//   return (
//     <>
//       <div className='detail'>
//         <img src={product.image} alt={product.name} />

//         <div>
//           <span className='badge'>{product.romType}</span>
//           <h2>{product.name}</h2>
//           <p className='price'>₱{product.price}</p>
//           <p>{product.description}</p>
//           <p>{product.ram}GB RAM / {product.storage}GB storage</p>

//           <h4>Color</h4>
//           <div className='options'>
//             {product.colors.map((c) => (
//               <button
//                 key={c}
//                 className={c === color ? 'option active' : 'option'}
//                 onClick={() => setColor(c)}
//               >
//                 {c}
//               </button>
//             ))}
//           </div>

//           <h4>Quantity</h4>
//           <div className='qty'>
//             <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
//             <span>{quantity}</span>
//             <button onClick={() => setQuantity(quantity + 1)}>+</button>
//           </div>

//           <button className='btn full' onClick={() => addToCart(product, color, quantity)}>
//             Add to cart
//           </button>

//           <h4>Specifications</h4>
//           <table className='spec-table'>
//             <tbody>
//               {Object.entries(product.specs).map(([key, value]) => (
//                 <tr key={key}>
//                   <td>{key}</td>
//                   <td>{value}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <section>
//         <h3>You may also like</h3>
//         <div className='grid'>
//           {related.map((p) => (
//             <PhoneCard key={p.id} product={p} />
//           ))}
//         </div>
//       </section>
//     </>
//   )
// }

// export default ProductDetail

// import { useState, useEffect } from 'react'
// import { useParams, Link } from 'react-router-dom'
// import { Minus, Plus, Info, ArrowRight } from 'lucide-react'
// import { products, colorHex } from '../data/products'
// import { useCart } from '../context/CartContext'
// import PhoneCard from '../components/product/PhoneCard'
// import { formatPrice } from '../utils/formatPrice'

// const panels = [
//   {
//     key: 'warranty',
//     title: 'Warranty',
//     text: 'Warranty coverage depends on the model and seller terms. Review the applicable coverage, exclusions and return process before placing your order.',
//   },
//   {
//     key: 'shipping',
//     title: 'Shipping',
//     text: 'Enter your address at checkout to see delivery charges and available payment methods. Dispatch and delivery estimates are confirmed with your order.',
//   },
// ]

// function ProductDetail() {
//   const { id } = useParams()
//   const product = products.find((p) => p.id === Number(id))

//   useEffect(() => {
//     window.scrollTo(0, 0)
//   }, [id])

//   if (!product) {
//     return (
//       <div className='page'>
//         <h2>Phone not found</h2>
//         <Link to='/shop'>Back to shop</Link>
//       </div>
//     )
//   }

//   // key resets the selections when you open a different phone
//   return <ProductView key={product.id} product={product} />
// }

// function ProductView({ product }) {
//   const { addToCart } = useCart()

//   const variants = product.variants || [
//     { ram: product.ram, storage: product.storage, price: product.price },
//   ]
//   const gallery = product.gallery || [product.image]

//   const [color, setColor] = useState(product.colors[0])
//   const [variantIndex, setVariantIndex] = useState(0)
//   const [quantity, setQuantity] = useState(1)
//   const [activeImage, setActiveImage] = useState(0)
//   const [openPanels, setOpenPanels] = useState({ warranty: true, shipping: true })

//   const variant = variants[variantIndex]
//   const related = products.filter((p) => p.id !== product.id).slice(0, 4)

//   const togglePanel = (key) => setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }))

//   return (
//     <div className='detail-main'>
//       <p className='breadcrumb'>
//         <Link to='/'>Home</Link> &nbsp;/&nbsp; <Link to='/shop'>Shop</Link> &nbsp;/&nbsp; {product.name}
//       </p>

//       <div className='detail-overview'>
//         {/* Left: gallery and specifications */}
//         <div className='detail-left'>
//           <div className='gallery-main'>
//             <img src={gallery[activeImage]} alt={product.name} />
//           </div>

//           {gallery.length > 1 && (
//             <div className='thumbs'>
//               {gallery.map((src, i) => (
//                 <button
//                   key={i}
//                   className={i === activeImage ? 'thumb active' : 'thumb'}
//                   onClick={() => setActiveImage(i)}
//                   aria-label={`Show image ${i + 1}`}
//                 >
//                   <img src={src} alt='' />
//                 </button>
//               ))}
//             </div>
//           )}

//           <div className='specs'>
//             <h3>The essentials.</h3>
//             <div>
//               {Object.entries(product.specs).map(([name, value]) => (
//                 <div key={name} className='spec-row'>
//                   <span>{name}</span>
//                   <span>{value}</span>
//                 </div>
//               ))}
//             </div>
//             <p className='small muted'>
//               Specifications shown for the selected {variant.ram}GB / {variant.storage}GB configuration.
//             </p>
//           </div>
//         </div>

//         {/* Right: purchase panel */}
//         <div className='purchase'>
//           <div className='intro'>
//             <p className='label'>
//               {product.brand}{product.tagline ? ` · ${product.tagline}` : ''}
//             </p>
//             <h2>{product.name}</h2>
//             <div className='price-row'>
//               <span className='big-price'>{formatPrice(variant.price)}</span>
//               <span className='rom-badge'>{product.romType}</span>
//             </div>
//             <p className='muted lead'>{product.description}</p>
//           </div>

//           {product.romType === 'China ROM' && (
//             <div className='rom-note'>
//               <div className='rom-note__title'>
//                 <Info size={16} strokeWidth={1.5} />
//                 <span>Please read · Original China ROM</span>
//               </div>
//               <p className='small muted'>
//                 English and Chinese supported. Google Play may need manual setup. Some Google features,
//                 Android Auto, banking apps and notifications may not work as on a global ROM. Check carrier
//                 bands locally; no global ROM conversion is included.
//               </p>
//             </div>
//           )}

//           <div className='choice'>
//             <p>Color — {color}</p>
//             <div className='swatches'>
//               {product.colors.map((c) => (
//                 <button
//                   key={c}
//                   className={c === color ? 'swatch active' : 'swatch'}
//                   onClick={() => setColor(c)}
//                   aria-label={c}
//                 >
//                   <span style={{ background: colorHex[c] || '#CCCCCC' }} />
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className='choice'>
//             <p>Memory &amp; storage</p>
//             <div className='variant-options'>
//               {variants.map((v, i) => (
//                 <button
//                   key={`${v.ram}-${v.storage}`}
//                   className={i === variantIndex ? 'variant active' : 'variant'}
//                   onClick={() => setVariantIndex(i)}
//                 >
//                   {v.ram}GB / {v.storage}GB
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className='buy-row'>
//             <div className='stepper'>
//               <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label='Decrease quantity'>
//                 <Minus size={16} strokeWidth={1.5} />
//               </button>
//               <span>{quantity}</span>
//               <button onClick={() => setQuantity(quantity + 1)} aria-label='Increase quantity'>
//                 <Plus size={16} strokeWidth={1.5} />
//               </button>
//             </div>
//             <p className='small muted'>
//               {product.soldOut ? 'Sold out' : 'In stock · Ready for dispatch'}
//             </p>
//           </div>

//           <button
//             className='btn btn-primary btn-block'
//             disabled={product.soldOut}
//             onClick={() => addToCart(product, color, quantity, variant)}
//           >
//             {product.soldOut ? 'Sold out' : `Add to cart — ${formatPrice(variant.price * quantity)}`}
//             {!product.soldOut && <Plus size={20} strokeWidth={1.5} />}
//           </button>

//           <p className='small muted center'>Shipping calculated at checkout · Prices in PHP</p>

//           <div>
//             {panels.map((panel) => (
//               <div key={panel.key} className='accordion'>
//                 <button className='accordion-heading' onClick={() => togglePanel(panel.key)}>
//                   <span>{panel.title}</span>
//                   {openPanels[panel.key] ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
//                 </button>
//                 {openPanels[panel.key] && <p>{panel.text}</p>}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Related phones */}
//       <section className='related'>
//         <div className='related-heading'>
//           <h2>You may also like.</h2>
//           <Link to='/shop' className='btn btn-quiet'>
//             Explore all phones <ArrowRight size={20} strokeWidth={1.5} />
//           </Link>
//         </div>
//         <div className='grid-4'>
//           {related.map((p) => (
//             <PhoneCard key={p.id} product={p} />
//           ))}
//         </div>
//       </section>
//     </div>
//   )
// }

// export default ProductDetail

// import { useState, useEffect } from 'react'
// import { useParams, Link } from 'react-router-dom'
// import { formatPrice } from '../utils/formatPrice'

// function ProductDetail() {
//   const { id } = useParams()
//   const [product, setProduct] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     async function loadProduct() {
//       try {
//         setLoading(true)
//         const res = await fetch(`http://localhost:5000/api/products/${id}`)
//         if (!res.ok) throw new Error('Product not found')
//         const data = await res.json()
//         setProduct(data)
//       } catch (err) {
//         setError('Could not load product details.')
//       } finally {
//         setLoading(false)
//       }
//     }

//     loadProduct()
//   }, [id])

//   if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading product…</div>
//   if (error || !product) return <div style={{ padding: '4rem', textAlign: 'center' }}><h2>{error || 'Product not found'}</h2><Link to='/shop'>Back to shop</Link></div>

//   return (
//     <div className='product-detail-page' style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
//       <Link to='/shop' className='accent-link'>← Back to shop</Link>

//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1.5rem' }}>
//         <div>
//           <div style={{ background: '#f0f0f0', height: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
//             <h2>{product.name}</h2>
//           </div>
//         </div>

//         <div>
//           <span className='muted'>{product.brand}</span>
//           <h1>{product.name}</h1>
//           <p className='price' style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '1rem 0' }}>
//             {formatPrice(product.base_price)}
//           </p>
//           <p className='muted'>{product.description}</p>

//           <div style={{ marginTop: '2rem' }}>
//             <h4>Available Variants ({product.variants?.length || 0}):</h4>
//             <ul>
//               {product.variants?.map(v => (
//                 <li key={v.variant_id} style={{ margin: '0.5rem 0' }}>
//                   {v.color} — {v.ram_gb}GB RAM / {v.storage_gb}GB Storage — <strong>{formatPrice(v.price)}</strong> ({v.stock_qty} left)
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ProductDetail

// import { useState, useEffect } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { Minus, Plus, ArrowRight, Info } from "lucide-react";
// import { useCart } from "../context/CartContext";
// import PhoneCard from "../components/product/PhoneCard";
// import { formatPrice } from "../utils/formatPrice";

// const colorHex = {
//   "Jade green": "#80938A",
//   Ivory: "#EEEDE7",
//   Black: "#292B2B",
//   White: "#F2F2EF",
//   Silver: "#C9C9C6",
//   Gray: "#8C8C88",
//   Green: "#6F8A7A",
//   Titanium: "#9A9A94",
// };

// function ProductDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [related, setRelated] = useState([]);

//   useEffect(() => {
//     async function loadProduct() {
//       try {
//         setLoading(true);
//         setError("");

//         // Fetch main product details
//         const res = await fetch(`http://localhost:5000/api/products/${id}`);
//         if (!res.ok) throw new Error("Product not found");
//         const data = await res.json();

//         setProduct(data);

//         // Fetch all products for recommendations
//         const resAll = await fetch("http://localhost:5000/api/products");
//         if (resAll.ok) {
//           const allProducts = await resAll.json();
//           // Filter out current phone, take 4
//           const filtered = allProducts
//             .filter((p) => p.product_id !== data.product_id)
//             .slice(0, 4);
//           setRelated(filtered);
//         }
//       } catch (err) {
//         setError("Could not load product details.");
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadProduct();
//   }, [id]);

//   if (loading) {
//     return (
//       <div style={{ padding: "4rem", textAlign: "center" }}>
//         Loading product…
//       </div>
//     );
//   }

//   if (error || !product) {
//     return (
//       <div className="page" style={{ padding: "4rem", textAlign: "center" }}>
//         <h2>{error || "Product not found"}</h2>
//         <Link to="/shop" className="accent-link">
//           Back to shop
//         </Link>
//       </div>
//     );
//   }

//   // Wrap in a sub-component so color/quantity reset on navigation
//   return (
//     <ProductView key={product.product_id} product={product} related={related} />
//   );
// }

// function ProductView({ product, related }) {
//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   const variants = product.variants || [];
//   const firstVariant = variants[0];

//   // Color/Stock selection state
//   const [color, setColor] = useState(firstVariant?.color || "");
//   const [ramIndex, setRamIndex] = useState(0);
//   const [quantity, setQuantity] = useState(1);
//   const [activeImage, setActiveImage] = useState(0);

//   // Group variants by color
//   const colorOptions = [...new Set(variants.map((v) => v.color))];

//   // Filter RAM options for selected color
//   const ramOptions = variants.filter((v) => v.color === color);

//   // Current selected variant details
//   const selectedVariant = ramOptions[ramIndex] || ramOptions[0] || firstVariant;
//   const totalStockForColor = variants
//     .filter((v) => v.color === color)
//     .reduce((acc, cur) => acc + cur.stock_qty, 0);
//   const isSoldOut = selectedVariant ? selectedVariant.stock_qty === 0 : true;

//   // Reset RAM selection when color changes
//   const handleColorChange = (newColor) => {
//     setColor(newColor);
//     setRamIndex(0);
//   };

//   const handleAddToCart = () => {
//     if (selectedVariant && !isSoldOut) {
//       addToCart(
//         {
//           id: product.product_id,
//           name: product.name,
//           image: product.image || "",
//           price: selectedVariant.price,
//           romType: product.rom_type,
//         },
//         selectedVariant.color,
//         quantity,
//         selectedVariant,
//       );
//     }
//   };

//   const handleBuyNow = () => {
//     if (selectedVariant && !isSoldOut) {
//       // Buy now: Add to cart and jump straight to checkout
//       addToCart(
//         {
//           id: product.product_id,
//           name: product.name,
//           image: product.image || "",
//           price: selectedVariant.price,
//           romType: product.rom_type,
//         },
//         selectedVariant.color,
//         quantity,
//         selectedVariant,
//       );
//       navigate("/checkout");
//     }
//   };

//   const gallery = product.gallery || (product.image ? [product.image] : []);
//   const displayedProductName = product.name;

//   return (
//     <div className="detail-main">
//       <p className="breadcrumb">
//         <Link to="/">Home</Link> &nbsp;/&nbsp; <Link to="/shop">Shop</Link>{" "}
//         &nbsp;/&nbsp; {product.name}
//       </p>

//       <div className="detail-overview">
//         {/* Left: Gallery + Specs */}
//         <div className="detail-left">
//           <div className="gallery-main">
//             {gallery.length > 0 ? (
//               <img
//                 src={
//                   gallery[activeImage]
//                     ? `http://localhost:5000${gallery[activeImage]}`
//                     : ""
//                 }
//                 alt={product.name}
//               />
//             ) : (
//               // <img src={gallery[activeImage]} alt={product.name} />
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   width: "100%",
//                   height: "100%",
//                   background: "#f5f5f5",
//                 }}
//               >
//                 <h2>{product.name}</h2>
//               </div>
//             )}
//           </div>

//           {gallery.length > 1 && (
//             <div className="thumbs">
//               {gallery.map((src, i) => (
//                 <button
//                   key={i}
//                   className={i === activeImage ? "thumb active" : "thumb"}
//                   onClick={() => setActiveImage(i)}
//                   aria-label={`Show image ${i + 1}`}
//                 >
//                   <img src={src} alt="" />
//                 </button>
//               ))}
//             </div>
//           )}

//           {/* --- RESTORED: Specifications Section --- */}
//           {product.specs && Object.keys(product.specs).length > 0 && (
//             <div className="specs">
//               <h3>The essentials.</h3>
//               <div>
//                 {Object.entries(product.specs).map(([name, value]) => (
//                   <div key={name} className="spec-row">
//                     <span>{name}</span>
//                     <span>{value}</span>
//                   </div>
//                 ))}
//               </div>
//               <p className="small muted">
//                 Specifications shown for the selected configuration.
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Right: Purchase Panel */}
//         <div className="purchase">
//           <div className="intro">
//             <p className="label">{product.brand}</p>
//             <h2>{product.name}</h2>
//             <div className="price-row">
//               <span className="big-price">
//                 {formatPrice(selectedVariant?.price || product.base_price)}
//               </span>
//               {product.rom_type && (
//                 <span className="rom-badge">{product.rom_type}</span>
//               )}
//             </div>
//             <p className="muted lead">{product.description}</p>
//           </div>

//           {product.rom_type === "China ROM" && (
//             <div className="rom-note">
//               <div className="rom-note__title">
//                 <Info size={16} strokeWidth={1.5} />
//                 <span>Please read · Original China ROM</span>
//               </div>
//               <p className="small muted">
//                 English and Chinese supported. Google Play may need manual
//                 setup. Some Google features, Android Auto, banking apps and
//                 notifications may not work as on a global ROM. Check carrier
//                 bands locally; no global ROM conversion is included.
//               </p>
//             </div>
//           )}

//           {/* --- COLOR SELECTOR (Buttons with stock) --- */}
//           <div className="choice">
//             <p>
//               Color — {color}{" "}
//               <span className="muted">({totalStockForColor} available)</span>
//             </p>
//             <div
//               className="color-options"
//               style={{
//                 display: "flex",
//                 gap: "0.5rem",
//                 flexWrap: "wrap",
//                 marginTop: "0.5rem",
//               }}
//             >
//               {colorOptions.map((c) => {
//                 const stock = variants
//                   .filter((v) => v.color === c)
//                   .reduce((sum, v) => sum + v.stock_qty, 0);
//                 return (
//                   <button
//                     key={c}
//                     className={
//                       c === color ? "btn btn-primary" : "btn btn-outline"
//                     }
//                     onClick={() => handleColorChange(c)}
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "0.5rem",
//                       padding: "0.4rem 0.8rem",
//                     }}
//                   >
//                     <span
//                       style={{
//                         width: "14px",
//                         height: "14px",
//                         borderRadius: "50%",
//                         background: colorHex[c] || "#CCCCCC",
//                         border: "1px solid #ccc",
//                         display: "inline-block",
//                       }}
//                     />
//                     {c} ({stock})
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* --- RAM / STORAGE SELECTOR (Filtered by color) --- */}
//           <div className="choice">
//             <p>Memory &amp; storage — {color}</p>
//             <div className="variant-options">
//               {ramOptions.map((v, i) => (
//                 <button
//                   key={`${v.ram_gb}-${v.storage_gb}`}
//                   className={i === ramIndex ? "variant active" : "variant"}
//                   onClick={() => setRamIndex(i)}
//                 >
//                   {v.ram_gb}GB / {v.storage_gb}GB
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* --- QUANTITY + STOCK DISPLAY --- */}
//           <div className="buy-row">
//             <div className="stepper">
//               <button
//                 onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                 aria-label="Decrease quantity"
//               >
//                 <Minus size={16} strokeWidth={1.5} />
//               </button>
//               <span>{quantity}</span>
//               <button
//                 onClick={() =>
//                   setQuantity(Math.min(selectedVariant.stock_qty, quantity + 1))
//                 }
//                 disabled={quantity >= selectedVariant.stock_qty}
//                 aria-label="Increase quantity"
//               >
//                 <Plus />
//               </button>
//               {/* <button onClick={() => setQuantity(quantity + 1)} aria-label='Increase quantity'>
//                 <Plus size={16} strokeWidth={1.5} />
//               </button> */}
//             </div>
//             <p className="small muted">
//               {isSoldOut ? (
//                 <span style={{ color: "#c62828" }}>Sold out</span>
//               ) : (
//                 `${selectedVariant.stock_qty} in stock · Ready for dispatch`
//               )}
//             </p>
//           </div>

//           {/* --- RESTORED: ADD TO CART + BUY NOW --- */}
//           <div
//             style={{ display: "flex", flexDirection: "column", gap: "12px" }}
//           >
//             <button
//               className="btn btn-primary btn-block"
//               disabled={isSoldOut}
//               onClick={handleAddToCart}
//             >
//               {isSoldOut
//                 ? "Sold out"
//                 : `Add to cart — ${formatPrice(selectedVariant.price * quantity)}`}
//             </button>

//             <button
//               className="btn btn-outline btn-block"
//               disabled={isSoldOut}
//               onClick={handleBuyNow}
//               style={{ fontWeight: "600" }}
//             >
//               {isSoldOut
//                 ? "Sold out"
//                 : `Buy now — ${formatPrice(selectedVariant.price * quantity)}`}
//             </button>
//           </div>

//           <p className="small muted center">
//             Shipping calculated at checkout · Prices in PHP
//           </p>
//         </div>
//       </div>

//       {/* --- RESTORED: RELATED PRODUCTS --- */}
//       {related && related.length > 0 && (
//         <section className="related">
//           <div className="related-heading">
//             <h2>You may also like.</h2>
//             <Link to="/shop" className="btn btn-quiet">
//               Explore all phones <ArrowRight size={20} strokeWidth={1.5} />
//             </Link>
//           </div>
//           <div className="grid-4">
//             {related.map((p) => (
//               <PhoneCard key={p.product_id} product={p} />
//             ))}
//           </div>
//         </section>
//       )}
//     </div>
//   );
// }

// export default ProductDetail;



import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Minus, Plus, ArrowRight, Info } from "lucide-react";
import { useCart } from "../context/CartContext";
import PhoneCard from "../components/product/PhoneCard";
import { formatPrice } from "../utils/formatPrice";

const colorHex = {
  "Jade green": "#80938A",
  Ivory: "#EEEDE7",
  Black: "#292B2B",
  White: "#F2F2EF",
  Silver: "#C9C9C6",
  Gray: "#8C8C88",
  Green: "#6F8A7A",
  Titanium: "#9A9A94",
};

// Photos can be a full web link (https://...) or a file saved on our server (/uploads/...)
const API = "http://localhost:5000";
const imgSrc = (path) => {
  if (!path) return "";
  return /^https?:\/\//i.test(path) ? path : `${API}/${path.replace(/^\/+/, "")}`;
};

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [related, setRelated] = useState([]);

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        setError("");

        // Fetch main product details
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();

        setProduct(data);

        // Fetch all products for recommendations
        const resAll = await fetch("http://localhost:5000/api/products");
        if (resAll.ok) {
          const allProducts = await resAll.json();
          // Filter out current phone, take 4
          const filtered = allProducts
            .filter((p) => p.product_id !== data.product_id)
            .slice(0, 4);
          setRelated(filtered);
        }
      } catch (err) {
        setError("Could not load product details.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: "4rem", textAlign: "center" }}>
        Loading product…
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page" style={{ padding: "4rem", textAlign: "center" }}>
        <h2>{error || "Product not found"}</h2>
        <Link to="/shop" className="accent-link">
          Back to shop
        </Link>
      </div>
    );
  }

  // Wrap in a sub-component so color/quantity reset on navigation
  return (
    <ProductView key={product.product_id} product={product} related={related} />
  );
}

function ProductView({ product, related }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const variants = product.variants || [];
  const firstVariant = variants[0];

  // Color/Stock selection state
  const [color, setColor] = useState(firstVariant?.color || "");
  const [ramIndex, setRamIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  // Group variants by color
  const colorOptions = [...new Set(variants.map((v) => v.color))];

  // Filter RAM options for selected color
  const ramOptions = variants.filter((v) => v.color === color);

  // Current selected variant details
  const selectedVariant = ramOptions[ramIndex] || ramOptions[0] || firstVariant;
  const totalStockForColor = variants
    .filter((v) => v.color === color)
    .reduce((acc, cur) => acc + cur.stock_qty, 0);
  const isSoldOut = selectedVariant ? selectedVariant.stock_qty === 0 : true;

  // Reset RAM selection when color changes
  const handleColorChange = (newColor) => {
    setColor(newColor);
    setRamIndex(0);
    setQuantity(1);
    setActiveImage(0);
  };

  if (!selectedVariant) {
    return (
      <div className="page" style={{ textAlign: "center" }}>
        <h2>{product.name}</h2>
        <p className="muted">This phone has no options yet.</p>
        <Link to="/shop" className="accent-link">Back to shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (selectedVariant && !isSoldOut) {
      addToCart(
        {
          id: product.product_id,
          name: product.name,
          image: imgSrc(selectedVariant.image_path || product.image),
          price: selectedVariant.price,
          romType: product.rom_type,
        },
        selectedVariant.color,
        quantity,
        selectedVariant,
      );
    }
  };

  const handleBuyNow = () => {
    if (selectedVariant && !isSoldOut) {
      // Buy now: Add to cart and jump straight to checkout
      addToCart(
        {
          id: product.product_id,
          name: product.name,
          image: imgSrc(selectedVariant.image_path || product.image),
          price: selectedVariant.price,
          romType: product.rom_type,
        },
        selectedVariant.color,
        quantity,
        selectedVariant,
      );
      navigate("/checkout");
    }
  };

  // Photos for the selected colour (or every photo if that colour has none)
  const colorImages = variants
    .filter((v) => v.color === color)
    .map((v) => v.image_path)
    .filter(Boolean);
  const allImages = variants.map((v) => v.image_path).filter(Boolean);
  const gallery = [...new Set(colorImages.length ? colorImages : allImages)];
  const mainImage = gallery[activeImage] ?? gallery[0];

  // Specs come from the product's own columns
  const specs = Object.fromEntries(
    Object.entries({
      Chipset: product.chipset,
      Display: product.display || product.display_spec,
      Battery: product.battery || product.battery_spec,
      Camera: product.camera || product.camera_spec,
      "ROM type": product.rom_type,
      Memory: selectedVariant
        ? `${selectedVariant.ram_gb}GB RAM / ${selectedVariant.storage_gb}GB storage`
        : "",
    }).filter(([, value]) => value),
  );

  return (
    <div className="detail-main">
      <p className="breadcrumb">
        <Link to="/">Home</Link> &nbsp;/&nbsp; <Link to="/shop">Shop</Link>{" "}
        &nbsp;/&nbsp; {product.name}
      </p>

      <div className="detail-overview">
        {/* Left: Gallery + Specs */}
        <div className="detail-left">
          <div className="gallery-main">
            {gallery.length > 0 ? (
              <img
                src={imgSrc(mainImage)}
                alt={product.name}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: "100%",
                  background: "#f5f5f5",
                }}
              >
                <h2>{product.name}</h2>
              </div>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="thumbs">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  className={i === activeImage ? "thumb active" : "thumb"}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={imgSrc(src)} alt="" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}

          {/* --- Specifications Section --- */}
          {Object.keys(specs).length > 0 && (
            <div className="specs">
              <h3>The essentials.</h3>
              <div>
                {Object.entries(specs).map(([name, value]) => (
                  <div key={name} className="spec-row">
                    <span>{name}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
              <p className="small muted">
                Specifications shown for the selected configuration.
              </p>
            </div>
          )}
        </div>

        {/* Right: Purchase Panel */}
        <div className="purchase">
          <div className="intro">
            <p className="label">{product.brand}</p>
            <h2>{product.name}</h2>
            <div className="price-row">
              <span className="big-price">
                {formatPrice(selectedVariant?.price || product.base_price)}
              </span>
              {product.rom_type && (
                <span className="rom-badge">{product.rom_type}</span>
              )}
            </div>
            <p className="muted lead">{product.description}</p>
          </div>

          {product.rom_type === "China ROM" && (
            <div className="rom-note">
              <div className="rom-note__title">
                <Info size={16} strokeWidth={1.5} />
                <span>Please read · Original China ROM</span>
              </div>
              <p className="small muted">
                English and Chinese supported. Google Play may need manual
                setup. Some Google features, Android Auto, banking apps and
                notifications may not work as on a global ROM. Check carrier
                bands locally; no global ROM conversion is included.
              </p>
            </div>
          )}

          {/* --- COLOR SELECTOR (Buttons with stock) --- */}
          <div className="choice">
            <p>
              Color — {color}{" "}
              <span className="muted">({totalStockForColor} available)</span>
            </p>
            <div
              className="color-options"
              style={{
                display: "flex",
                gap: "0.5rem",
                flexWrap: "wrap",
                marginTop: "0.5rem",
              }}
            >
              {colorOptions.map((c) => {
                const stock = variants
                  .filter((v) => v.color === c)
                  .reduce((sum, v) => sum + v.stock_qty, 0);
                return (
                  <button
                    key={c}
                    className={
                      c === color ? "btn btn-primary" : "btn btn-secondary"
                    }
                    onClick={() => handleColorChange(c)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.4rem 0.8rem",
                    }}
                  >
                    <span
                      style={{
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        background: colorHex[c] || "#CCCCCC",
                        border: "1px solid #ccc",
                        display: "inline-block",
                      }}
                    />
                    {c} ({stock})
                  </button>
                );
              })}
            </div>
          </div>

          {/* --- RAM / STORAGE SELECTOR (Filtered by color) --- */}
          <div className="choice">
            <p>Memory &amp; storage — {color}</p>
            <div className="variant-options">
              {ramOptions.map((v, i) => (
                <button
                  key={`${v.ram_gb}-${v.storage_gb}`}
                  className={i === ramIndex ? "variant active" : "variant"}
                  onClick={() => {
                    setRamIndex(i);
                    setQuantity(1);
                  }}
                >
                  {v.ram_gb}GB / {v.storage_gb}GB
                </button>
              ))}
            </div>
          </div>

          {/* --- QUANTITY + STOCK DISPLAY --- */}
          <div className="buy-row">
            <div className="stepper">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} strokeWidth={1.5} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() =>
                  setQuantity(Math.min(selectedVariant.stock_qty, quantity + 1))
                }
                disabled={quantity >= selectedVariant.stock_qty}
                aria-label="Increase quantity"
              >
                <Plus />
              </button>
            </div>
            <p className="small muted">
              {isSoldOut ? (
                <span style={{ color: "#c62828" }}>Sold out</span>
              ) : (
                `${selectedVariant.stock_qty} in stock · Ready for dispatch`
              )}
            </p>
          </div>

          {/* --- ADD TO CART + BUY NOW --- */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <button
              className="btn btn-primary btn-block"
              disabled={isSoldOut}
              onClick={handleAddToCart}
            >
              {isSoldOut
                ? "Sold out"
                : `Add to cart — ${formatPrice(selectedVariant.price * quantity)}`}
            </button>

            <button
              className="btn btn-secondary btn-block"
              disabled={isSoldOut}
              onClick={handleBuyNow}
              style={{ fontWeight: "600" }}
            >
              {isSoldOut
                ? "Sold out"
                : `Buy now — ${formatPrice(selectedVariant.price * quantity)}`}
            </button>
          </div>

          <p className="small muted center">
            Shipping calculated at checkout · Prices in PHP
          </p>
        </div>
      </div>

      {/* --- RELATED PRODUCTS --- */}
      {related && related.length > 0 && (
        <section className="related">
          <div className="related-heading">
            <h2>You may also like.</h2>
            <Link to="/shop" className="btn btn-quiet">
              Explore all phones <ArrowRight size={20} strokeWidth={1.5} />
            </Link>
          </div>
          <div className="grid-4">
            {related.map((p) => (
              <PhoneCard key={p.product_id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetail;