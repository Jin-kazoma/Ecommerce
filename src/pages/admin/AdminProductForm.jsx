import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ImagePlus, X, Plus } from 'lucide-react'
import { products } from '../../data/products'

const emptyForm = {
  name: '', brand: 'Xiaomi', price: '', oldPrice: '',
  romType: 'China ROM', chipset: '', display: '', battery: '', camera: '',
  description: '', colors: '', soldOut: false,
}

function AdminProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const existing = id ? products.find((p) => String(p.id) === id) : null

  const [form, setForm] = useState(
    existing ? { ...emptyForm, ...existing, colors: (existing.colors || []).join(', ') } : emptyForm
  )
  const [variants, setVariants] = useState(
    existing?.variants?.length ? existing.variants : [{ ram: '', storage: '', price: '' }]
  )
  const [images, setImages] = useState(
    existing?.image ? [{ preview: existing.image, file: null }] : []
  )
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  // Photos
  const addImages = (e) => {
    const files = Array.from(e.target.files)
    const next = files.map((file) => ({ file, preview: URL.createObjectURL(file) }))
    setImages([...images, ...next])
    e.target.value = ''
  }
  const removeImage = (i) => setImages(images.filter((_, idx) => idx !== i))

  // Memory & storage options
  const updateVariant = (i, field) => (e) =>
    setVariants(variants.map((v, idx) => (idx === i ? { ...v, [field]: e.target.value } : v)))
  const addVariant = () => setVariants([...variants, { ram: '', storage: '', price: '' }])
  const removeVariant = (i) => setVariants(variants.filter((_, idx) => idx !== i))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim()) return setError('Please enter the phone name.')
    if (!form.price || Number(form.price) <= 0) return setError('Please enter a valid price.')
    if (images.length === 0) return setError('Please add at least one photo.')

    setSaving(true)
    // TODO with Supabase later:
    // 1. Upload each images[i].file to Supabase Storage (bucket 'products'), get public URLs
    // 2. Insert or update the row in 'products' with form + image URLs
    // 3. Insert variants into 'product_variants'
    await new Promise((r) => setTimeout(r, 600))
    setSaving(false)
    setError('Saving is not connected yet. Backend coming soon.')
    // navigate('/admin') after it works
  }

  return (
    <div className='admin-page'>
      <Link to='/admin' className='small accent-link admin-back'>
        <ArrowLeft size={16} strokeWidth={1.5} /> Back to products
      </Link>
      <h2>{existing ? 'Edit phone' : 'Add a phone'}</h2>

      <form className='admin-form' onSubmit={handleSubmit} noValidate>
        {/* Photos */}
        <section className='admin-section'>
          <h3>Photos</h3>
          <p className='small muted'>The first photo is the main one shown in the shop.</p>
          <div className='photo-grid'>
            {images.map((img, i) => (
              <div key={i} className='photo-tile'>
                <img src={img.preview} alt='' />
                {i === 0 && <span className='photo-main small'>Main</span>}
                <button type='button' onClick={() => removeImage(i)} aria-label='Remove photo'>
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>
            ))}
            <label className='photo-add'>
              <ImagePlus size={24} strokeWidth={1.5} />
              <span className='small'>Add photos</span>
              <input type='file' accept='image/*' multiple onChange={addImages} hidden />
            </label>
          </div>
        </section>

        {/* Basic info */}
        <section className='admin-section'>
          <h3>Basic info</h3>
          <div className='admin-grid'>
            <div className='field admin-wide'>
              <label htmlFor='name'>Phone name</label>
              <input id='name' value={form.name} onChange={update('name')} placeholder='iQOO 13' />
            </div>
            <div className='field'>
              <label htmlFor='brand'>Brand</label>
              <select id='brand' value={form.brand} onChange={update('brand')}>
                <option>Xiaomi</option>
                <option>Redmi</option>
                <option>iQOO</option>
                <option>Realme</option>
              </select>
            </div>
            <div className='field'>
              <label htmlFor='romType'>ROM type</label>
              <select id='romType' value={form.romType} onChange={update('romType')}>
                <option>China ROM</option>
                <option>Global ROM</option>
              </select>
            </div>
            <div className='field admin-wide'>
              <label htmlFor='description'>Description</label>
              <textarea id='description' rows='4' value={form.description} onChange={update('description')} />
            </div>
          </div>
        </section>

        {/* Price */}
        <section className='admin-section'>
          <h3>Price</h3>
          <div className='admin-grid'>
            <div className='field'>
              <label htmlFor='price'>Price (₱)</label>
              <input id='price' type='number' min='0' value={form.price} onChange={update('price')} placeholder='25000' />
            </div>
            <div className='field'>
              <label htmlFor='oldPrice'>Old price (₱), optional</label>
              <input id='oldPrice' type='number' min='0' value={form.oldPrice} onChange={update('oldPrice')} />
              <span className='small muted'>Fill this to show a sale tag.</span>
            </div>
          </div>
        </section>

        {/* Memory & storage */}
        <section className='admin-section'>
          <h3>Memory and storage options</h3>
          <p className='small muted'>Add one row per option. Leave the price blank to use the base price.</p>
          {variants.map((v, i) => (
            <div key={i} className='variant-row'>
              <input placeholder='RAM, e.g. 12GB' value={v.ram} onChange={updateVariant(i, 'ram')} />
              <input placeholder='Storage, e.g. 256GB' value={v.storage} onChange={updateVariant(i, 'storage')} />
              <input type='number' placeholder='Price (₱)' value={v.price} onChange={updateVariant(i, 'price')} />
              <button type='button' onClick={() => removeVariant(i)} aria-label='Remove option'>
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
          ))}
          <button type='button' className='btn btn-secondary admin-add' onClick={addVariant}>
            <Plus size={16} strokeWidth={1.5} /> Add option
          </button>
        </section>

        {/* Specs */}
        <section className='admin-section'>
          <h3>Specs</h3>
          <div className='admin-grid'>
            <div className='field'>
              <label htmlFor='chipset'>Chipset</label>
              <input id='chipset' value={form.chipset} onChange={update('chipset')} placeholder='Snapdragon 8 Elite' />
            </div>
            <div className='field'>
              <label htmlFor='display'>Display</label>
              <input id='display' value={form.display} onChange={update('display')} placeholder='6.82" AMOLED 144Hz' />
            </div>
            <div className='field'>
              <label htmlFor='battery'>Battery</label>
              <input id='battery' value={form.battery} onChange={update('battery')} placeholder='6150 mAh, 120W' />
            </div>
            <div className='field'>
              <label htmlFor='camera'>Camera</label>
              <input id='camera' value={form.camera} onChange={update('camera')} placeholder='50MP main' />
            </div>
            <div className='field admin-wide'>
              <label htmlFor='colors'>Colors</label>
              <input id='colors' value={form.colors} onChange={update('colors')} placeholder='Black, White, Blue' />
              <span className='small muted'>Separate with commas.</span>
            </div>
          </div>
        </section>

        {/* Availability */}
        <section className='admin-section'>
          <h3>Availability</h3>
          <label className='check-row'>
            <input type='checkbox' checked={form.soldOut} onChange={update('soldOut')} />
            <span>Mark as sold out</span>
          </label>
        </section>

        {error && <p className='form-error' role='alert'>{error}</p>}

        <div className='admin-actions'>
          <button type='submit' className='btn btn-primary' disabled={saving}>
            {saving ? 'Saving…' : existing ? 'Save changes' : 'Add phone'}
          </button>
          <button type='button' className='btn btn-secondary' onClick={() => navigate('/admin')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default AdminProductForm