// import { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { useCart } from '../context/CartContext'

// function Checkout() {
//   const { cartItems, total, clearCart } = useCart()
//   const navigate = useNavigate()

//   const [form, setForm] = useState({
//     name: '', email: '', phone: '', address: '', city: '', payment: 'cod',
//   })
//   const [errors, setErrors] = useState({})

//   const shipping = total > 0 ? 10 : 0
//   const grandTotal = total + shipping

//   if (cartItems.length === 0) {
//     return (
//       <>
//         <h2>Your cart is empty</h2>
//         <Link to='/shop' className='btn'>Continue shopping</Link>
//       </>
//     )
//   }

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     const newErrors = {}
//     if (!form.name.trim()) newErrors.name = 'Name is required'
//     if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Enter a valid email'
//     if (!form.phone.trim()) newErrors.phone = 'Phone is required'
//     if (!form.address.trim()) newErrors.address = 'Address is required'
//     if (!form.city.trim()) newErrors.city = 'City is required'

//     setErrors(newErrors)
//     if (Object.keys(newErrors).length > 0) return

//     const orderNumber = 'MB-' + Math.floor(100000 + Math.random() * 900000)
//     const order = { orderNumber, items: cartItems, total: grandTotal, customer: form }

//     clearCart()
//     navigate('/order-confirmation', { state: order })
//   }

//   return (
//     <>
//       <h2>Checkout</h2>
//       <div className='checkout-layout'>
//         <form onSubmit={handleSubmit} className='checkout-form'>
//           <h3>Contact</h3>
//           <label>Full name
//             <input name='name' value={form.name} onChange={handleChange} />
//             {errors.name && <span className='error'>{errors.name}</span>}
//           </label>
//           <label>Email
//             <input name='email' value={form.email} onChange={handleChange} />
//             {errors.email && <span className='error'>{errors.email}</span>}
//           </label>
//           <label>Phone
//             <input name='phone' value={form.phone} onChange={handleChange} />
//             {errors.phone && <span className='error'>{errors.phone}</span>}
//           </label>

//           <h3>Shipping address</h3>
//           <label>Address
//             <input name='address' value={form.address} onChange={handleChange} />
//             {errors.address && <span className='error'>{errors.address}</span>}
//           </label>
//           <label>City
//             <input name='city' value={form.city} onChange={handleChange} />
//             {errors.city && <span className='error'>{errors.city}</span>}
//           </label>

//           <h3>Payment</h3>
//           <label>
//             <input type='radio' name='payment' value='cod' checked={form.payment === 'cod'} onChange={handleChange} />
//             Cash on delivery
//           </label>
//           <label>
//             <input type='radio' name='payment' value='ewallet' checked={form.payment === 'ewallet'} onChange={handleChange} />
//             E-wallet
//           </label>
//           <label>
//             <input type='radio' name='payment' value='bank' checked={form.payment === 'bank'} onChange={handleChange} />
//             Bank transfer
//           </label>

//           <button type='submit' className='btn full'>Place order</button>
//         </form>

//         <aside className='summary'>
//           <h3>Order summary</h3>
//           {cartItems.map((item) => (
//             <div key={item.key} className='summary-row'>
//               <span>{item.name} ({item.color}) x {item.quantity}</span>
//               <span>${item.price * item.quantity}</span>
//             </div>
//           ))}
//           <div className='summary-row'><span>Subtotal</span><span>${total}</span></div>
//           <div className='summary-row'><span>Shipping</span><span>${shipping}</span></div>
//           <div className='summary-row total'><strong>Total</strong><strong>${grandTotal}</strong></div>
//         </aside>
//       </div>
//     </>
//   )
// }

// export default Checkout

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LockKeyhole,
  Minus,
  Plus,
  ChevronDown,
  Circle,
  CircleDot,
  Wallet,
  Landmark,
  Banknote,
  Check,
  ArrowRight,
  Truck,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
// import { saveOrder } from '../utils/orderStore'
// import { getUser } from '../utils/auth'
import { apiFetch } from "../utils/api";

const SHIPPING = 150;

const countries = [
  "Philippines",
  "Singapore",
  "Malaysia",
  "Indonesia",
  "Thailand",
  "Vietnam",
];

const paymentOptions = [
  {
    value: "ewallet",
    title: "Gcash",
    text: "Payment instructions shared after ordering.",
    Icon: Wallet,
  },
  {
    value: "bank",
    title: "Bank transfer",
    text: "Transfer details included in your order email.",
    Icon: Landmark,
  },
  {
    value: "cod",
    title: "Cash on delivery",
    text: (total) =>
      `Pay ${formatPrice(total)} on arrival. Available for this address.`,
    Icon: Banknote,
  },
];

const emptyForm = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  address: "",
  apartment: "",
  city: "",
  postal: "",
  region: "",
  country: "Philippines",
  payment: "cod",
};

function CheckoutHeader() {
  return (
    <header className="checkout-header">
      <Link to="/" className="logo">
        Mobosen
      </Link>
      <div className="checkout-header__secure">
        <LockKeyhole size={16} strokeWidth={1.5} />
        <span>Checkout</span>
      </div>
    </header>
  );
}

function CheckoutFooter() {
  return (
    <footer className="checkout-footer">
      <p>© 2026 Mobosen</p>
      <nav>
        <Link to="/">Privacy</Link>
        <Link to="/">Terms</Link>
        <Link to="/">Contact</Link>
      </nav>
    </footer>
  );
}

// Defined outside Checkout so inputs keep focus while typing
function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}) {
  return (
    <div className={error ? "field has-error" : "field"}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

function Checkout() {
  const { cartItems, total, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [ack, setAck] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  if (cartItems.length === 0) {
    return (
      <>
        <CheckoutHeader />
        <div className="checkout-content">
          <h2 className="empty-title">Your bag is empty</h2>
          <div>
            <Link to="/shop" className="btn btn-primary">
              Continue shopping
            </Link>
          </div>
        </div>
        <CheckoutFooter />
      </>
    );
  }

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const grandTotal = total + SHIPPING;
  const needsAck = cartItems.some((item) => item.romType === "China ROM");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!/\S+@\S+\.\S+/.test(form.email))
      next.email = "Enter a valid email address";
    if (!form.firstName.trim()) next.firstName = "First name is required";
    if (!form.lastName.trim()) next.lastName = "Last name is required";
    if (!form.phone.trim()) next.phone = "Phone number is required";
    if (!form.address.trim()) next.address = "Street address is required";
    if (!form.city.trim()) next.city = "City is required";
    if (!form.postal.trim()) next.postal = "Postal code is required";
    if (!form.region.trim()) next.region = "Province / region is required";
    if (needsAck && !ack)
      next.ack = "Please confirm you have reviewed the China ROM information";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setServerError("");
    setSubmitting(true);

    try {
      // The server checks stock and works out the prices itself, then saves the order
      const order = await apiFetch("/api/orders", {
        method: "POST",
        body: {
          customer: {
            name: `${form.firstName} ${form.lastName}`.trim(),
            email: form.email,
            phone: form.phone,
            address: form.address,
            apartment: form.apartment,
            city: form.city,
            postal: form.postal,
            region: form.region,
            country: form.country,
          },
          payment: form.payment,
          items: cartItems.map((item) => ({
            variant_id: item.variantId,
            quantity: item.quantity,
          })),
        },
      });

      clearCart();
      navigate("/order-confirmation", { state: order });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }

    //   const orderNumber = 'MB-' + Math.floor(100000 + Math.random() * 900000)
    //   const order = {
    //     orderNumber,
    //     placedAt: new Date().toISOString(),
    //     items: cartItems,
    //     total: grandTotal,
    //     payment: form.payment,
    //     customer: { ...form, name: `${form.firstName} ${form.lastName}` },
    //   }
    //   saveOrder({ ...order, shipping: SHIPPING }, getUser())
    //   clearCart()
    //   navigate('/order-confirmation', { state: order })
    // }
  };
  return (
    <>
      <CheckoutHeader />

      <form className="checkout-content" onSubmit={handleSubmit} noValidate>
        <div className="checkout-heading">
          <div>
            <p className="label">One considered choice</p>
            <h2>Make it yours.</h2>
          </div>
          <p className="small muted">
            Cart &nbsp;/&nbsp; Delivery &amp; payment &nbsp;/&nbsp; Confirmation
          </p>
        </div>

        <div className="checkout-grid">
          {/* Left column */}
          <div className="checkout-main">
            {/* Your bag */}
            <section className="bag">
              <div className="section-title">
                <h3>Your bag</h3>
                <p className="muted">
                  {itemCount} item{itemCount > 1 ? "s" : ""}
                </p>
              </div>
              <div className="divider" />

              {cartItems.map((item) => (
                <div key={item.key}>
                  <div className="bag-item">
                    <div className="bag-item__media">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="bag-item__details">
                      <p className="bag-item__name">{item.name}</p>
                      <p className="muted">
                        {item.color}
                        {item.variantLabel ? ` · ${item.variantLabel}` : ""}
                      </p>
                      {item.romType && (
                        <p className="small accent">{item.romType}</p>
                      )}

                      <div className="bag-item__controls">
                        <div className="stepper">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} strokeWidth={1.5} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} strokeWidth={1.5} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="remove-link small muted"
                          onClick={() => removeFromCart(item.key)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <p className="bag-item__price">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                  <div className="divider bag-divider" />
                </div>
              ))}
            </section>

            {/* Delivery details */}
            <section className="delivery">
              <h3>Delivery details</h3>

              <Field
                label="Email address"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
              />

              <div className="field-row">
                <Field
                  label="First name"
                  name="firstName"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={handleChange}
                  error={errors.firstName}
                />
                <Field
                  label="Last name"
                  name="lastName"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={handleChange}
                  error={errors.lastName}
                />
              </div>

              <Field
                label="Phone number"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <Field
                label="Street address"
                name="address"
                autoComplete="address-line1"
                value={form.address}
                onChange={handleChange}
                error={errors.address}
              />
              <Field
                label="Apartment, suite, etc. (optional)"
                name="apartment"
                autoComplete="address-line2"
                value={form.apartment}
                onChange={handleChange}
              />

              <div className="field-row">
                <Field
                  label="City"
                  name="city"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={handleChange}
                  error={errors.city}
                />
                <Field
                  label="Postal code"
                  name="postal"
                  autoComplete="postal-code"
                  value={form.postal}
                  onChange={handleChange}
                  error={errors.postal}
                />
              </div>

              <div className="field-row">
                <Field
                  label="Province / region"
                  name="region"
                  autoComplete="address-level1"
                  value={form.region}
                  onChange={handleChange}
                  error={errors.region}
                />
                <div className="field">
                  <label htmlFor="country">Country</label>
                  <div className="select-box">
                    <select
                      id="country"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                    >
                      {countries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="payment">
              <h3>Payment</h3>
              <p className="muted">Choose how you’d like to pay.</p>

              {paymentOptions.map(({ value, title, text, Icon }) => {
                const selected = form.payment === value;
                return (
                  <label
                    key={value}
                    className={selected ? "pay-option selected" : "pay-option"}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={value}
                      checked={selected}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    {selected ? (
                      <CircleDot size={20} strokeWidth={1.5} />
                    ) : (
                      <Circle size={20} strokeWidth={1.5} />
                    )}
                    <span className="pay-option__text">
                      <span className="pay-option__title">{title}</span>
                      <span className="small muted">
                        {typeof text === "function" ? text(grandTotal) : text}
                      </span>
                    </span>
                    <Icon size={20} strokeWidth={1.5} />
                  </label>
                );
              })}
            </section>

            {/* Submit */}
            <section className="submit">
              {needsAck && (
                <div>
                  <label className="ack">
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={ack}
                      onChange={(e) => setAck(e.target.checked)}
                    />
                    <span className={ack ? "checkbox checked" : "checkbox"}>
                      {ack && <Check size={16} strokeWidth={1.5} />}
                    </span>
                    <span className="small muted">
                      I’ve reviewed the China ROM information, network
                      compatibility and warranty terms for this phone.
                    </span>
                  </label>
                  {errors.ack && (
                    <p className="field-error ack-error">{errors.ack}</p>
                  )}
                </div>
              )}

              {serverError && <p className="form-error">{serverError}</p>}

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={submitting}
              >
                {submitting ? (
                  "Placing order…"
                ) : (
                  <>
                    Place order — {formatPrice(grandTotal)}{" "}
                    <ArrowRight size={20} strokeWidth={1.5} />
                  </>
                )}
              </button>

              {/* <button type="submit" className="btn btn-primary btn-block">
                Place order — {formatPrice(grandTotal)}{" "}
                <ArrowRight size={20} strokeWidth={1.5} />
              </button> */}

              <p className="small muted">
                By placing your order, you agree to the Terms of service and
                Privacy policy.
              </p>
            </section>
          </div>

          {/* Right column: order summary */}
          <aside className="order-summary">
            <h3>Order summary</h3>
            <p className="muted">
              {itemCount} item{itemCount > 1 ? "s" : ""} · {cartItems[0].name}
              {cartItems.length > 1 ? ` + ${cartItems.length - 1} more` : ""}
            </p>

            <div className="divider" />

            <div className="sum-row">
              <span className="muted">Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="sum-row">
              <span className="muted">Standard shipping</span>
              <span>{formatPrice(SHIPPING)}</span>
            </div>

            <div className="divider" />

            <div className="sum-row total">
              <span>Total</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
            <p className="small muted">
              PHP
              {form.payment === "cod"
                ? " · No payment collected online for cash on delivery."
                : ""}
            </p>

            <div className="divider" />

            <div className="destination">
              <Truck size={20} strokeWidth={1.5} />
              <div>
                <p>
                  Standard delivery
                  {form.city.trim() ? ` to ${form.city.trim()}` : ""}
                </p>
                <p className="muted">
                  Delivery timing will be confirmed in your order email.
                </p>
              </div>
            </div>

            <p className="small muted">
              Need a hand?
              <br />
              hello@mobosen.example
            </p>
          </aside>
        </div>
      </form>

      <CheckoutFooter />
    </>
  );
}

export default Checkout;
