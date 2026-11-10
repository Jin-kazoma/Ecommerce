import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X, Check, Minus, Plus, ArrowRight } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatPrice'

function CartDrawer() {
  const { cartItems, isOpen, setIsOpen, justAdded, removeFromCart, updateQuantity, total, itemCount } = useCart()

  // Close with the Escape key
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, setIsOpen])

  if (!isOpen) return null

  const close = () => setIsOpen(false)
  const hasChinaRom = cartItems.some((item) => item.romType === 'China ROM')

  return (
    <>
      <div className='drawer-overlay' onClick={close} />

      <aside className='bag-drawer' role='dialog' aria-label='Your bag'>
        <div className='bag-drawer__heading'>
          <h2>Your bag ({itemCount})</h2>
          <button className='icon-btn' onClick={close} aria-label='Close bag'>
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className='bag-drawer__body'>
          {cartItems.length === 0 ? (
            <p className='muted'>Your bag is empty.</p>
          ) : (
            <>
              {justAdded && (
                <div className='added-bar'>
                  <Check size={20} strokeWidth={1.5} />
                  <p>Added to your bag.</p>
                </div>
              )}

              {cartItems.map((item) => (
                <div key={item.key} className='drawer-item-block'>
                  <div className='drawer-item'>
                    <div className='drawer-item__media'>
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className='drawer-item__details'>
                      <p className='drawer-item__name'>{item.name}</p>
                      <p className='small muted'>
                        {item.color}{item.variantLabel ? ` · ${item.variantLabel}` : ''}
                      </p>
                      {item.romType && <p className='small accent'>{item.romType}</p>}
                      <p className='drawer-item__price'>{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>

                  <div className='drawer-item__controls'>
                    <div className='stepper'>
                      <button onClick={() => updateQuantity(item.key, item.quantity - 1)} aria-label='Decrease quantity'>
                        <Minus size={16} strokeWidth={1.5} />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, item.quantity + 1)} aria-label='Increase quantity'>
                        <Plus size={16} strokeWidth={1.5} />
                      </button>
                    </div>
                    <button className='remove-link small muted' onClick={() => removeFromCart(item.key)}>
                      Remove
                    </button>
                  </div>

                  <div className='divider' />
                </div>
              ))}

              {hasChinaRom && (
                <p className='small muted drawer-note'>
                  A thoughtful choice. Please review the China ROM details before checking out.
                </p>
              )}
            </>
          )}
        </div>

        <div className='bag-drawer__actions'>
          {cartItems.length > 0 && (
            <>
              <div className='drawer-subtotal'>
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className='small muted'>Shipping calculated at checkout.</p>
              <Link to='/checkout' className='btn btn-primary btn-block' onClick={close}>
                View cart <ArrowRight size={20} strokeWidth={1.5} />
              </Link>
            </>
          )}
          <Link to='/shop' className='btn btn-quiet btn-block' onClick={close}>
            Continue shopping
          </Link>
        </div>
      </aside>
    </>
  )
}

export default CartDrawer