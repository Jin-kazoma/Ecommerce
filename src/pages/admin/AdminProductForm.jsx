// import { useState } from 'react'
// import { Link, useNavigate, useParams } from 'react-router-dom'
// import { ArrowLeft, ImagePlus, X, Plus, Copy } from 'lucide-react'
// import { products } from '../../data/products'

// // Later these come from GET /api/brands (the brands table)
// const brands = ['Xiaomi', 'Redmi', 'iQOO', 'Realme']

// const emptyForm = {
//   name: '', brand: 'Xiaomi', price: '', oldPrice: '',
//   romType: 'China ROM', chipset: '', display: '', battery: '', camera: '',
//   description: '', soldOut: false,
// }

// // One row = one product_variants row: color + RAM + storage, with its own price, stock and photo
// const emptyOption = () => ({ color: '', ram: '', storage: '', price: '', stock: '', photo: null })

// // Older product data keeps colors and memory options in two lists.
// // The database keeps one row for every combination, so build those rows here.
// function toOptionRows(p) {
//   if (!p) return [emptyOption()]
//   const memory = p.variants?.length ? p.variants : [{ ram: p.ram ?? '', storage: p.storage ?? '', price: '' }]
//   const colors = p.colors?.length ? p.colors : ['']
//   const rows = []
//   colors.forEach((color) =>
//     memory.forEach((m) => rows.push({ color, ram: m.ram ?? '', storage: m.storage ?? '', price: m.price ?? '', stock: '', photo: null }))
//   )
//   if (p.image && rows.length) rows[0].photo = { file: null, preview: p.image }
//   return rows
// }

// function AdminProductForm() {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const existing = id ? products.find((p) => String(p.id) === id) : null

//   const [form, setForm] = useState(existing ? { ...emptyForm, ...existing } : emptyForm)
//   const [options, setOptions] = useState(toOptionRows(existing))
//   const [mainIdx, setMainIdx] = useState(0) // which option's photo is the main photo (is_main)
//   const [error, setError] = useState('')
//   const [saving, setSaving] = useState(false)

//   const update = (field) => (e) =>
//     setForm({ ...form, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

//   // Options (product_variants rows)
//   const updateOption = (i, field) => (e) =>
//     setOptions(options.map((o, idx) => (idx === i ? { ...o, [field]: e.target.value } : o)))

//   const addOption = () => setOptions([...options, emptyOption()])

//   const copyOption = (i) => {
//     const copy = { ...options[i], photo: null, stock: '' }
//     setOptions([...options.slice(0, i + 1), copy, ...options.slice(i + 1)])
//     if (i < mainIdx) setMainIdx(mainIdx + 1)
//   }

//   const removeOption = (i) => {
//     if (options.length === 1) return
//     setOptions(options.filter((_, idx) => idx !== i))
//     if (i === mainIdx) setMainIdx(0)
//     else if (i < mainIdx) setMainIdx(mainIdx - 1)
//   }

//   const setPhoto = (i) => (e) => {
//     const file = e.target.files[0]
//     e.target.value = ''
//     if (!file) return
//     setOptions(options.map((o, idx) => (idx === i ? { ...o, photo: { file, preview: URL.createObjectURL(file) } } : o)))
//   }
//   const clearPhoto = (i) => setOptions(options.map((o, idx) => (idx === i ? { ...o, photo: null } : o)))

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setError('')

//     if (!form.name.trim()) return setError('Please enter the phone name.')
//     if (!form.price || Number(form.price) <= 0) return setError('Please enter a valid base price.')
//     if (options.some((o) => !o.color.trim() || !o.ram || !o.storage)) {
//       return setError('Every option needs a color, RAM and storage.')
//     }
//     if (options.some((o) => o.stock === '' || Number(o.stock) < 0)) {
//       return setError('Enter the stock for every option (0 or more).')
//     }
//     const seen = new Set()
//     for (const o of options) {
//       const key = `${o.color.trim().toLowerCase()}|${o.ram}|${o.storage}`
//       if (seen.has(key)) return setError('Two options have the same color, RAM and storage.')
//       seen.add(key)
//     }
//     if (!options.some((o) => o.photo)) return setError('Please add at least one photo.')
//     if (!options[mainIdx].photo) return setError('The option marked as Main photo has no photo. Add one or pick another.')

//     setSaving(true)
//     // TODO with the Express API later (multipart/form-data):
//     //   POST /api/products            (new phone)
//     //   PUT  /api/products/:id        (edit)
//     // products table:  product_name, brand_id, description, rom_type, chipset,
//     //                  display_spec, battery_spec, camera_spec, base_price, old_price, is_sold_out
//     // product_variants (one per option): color, ram_gb, storage_gb, price (blank = base_price),
//     //                  stock_qty, is_main (mainIdx), sort_order (position in this list),
//     //                  and the photo file, saved in the uploads folder as image_path
//     await new Promise((r) => setTimeout(r, 600))
//     setSaving(false)
//     setError('Saving is not connected yet. Backend coming soon.')
//     // navigate('/admin/products') after it works
//   }

//   return (
//     <div className='admin-page'>
//       <Link to='/admin/products' className='small accent-link admin-back'>
//         <ArrowLeft size={16} strokeWidth={1.5} /> Back to products
//       </Link>
//       <h2>{existing ? 'Edit phone' : 'Add a phone'}</h2>

//       <form className='admin-form' onSubmit={handleSubmit} noValidate>
//         {/* Basic info */}
//         <section className='admin-section'>
//           <h3>Basic info</h3>
//           <div className='admin-grid'>
//             <div className='field admin-wide'>
//               <label htmlFor='name'>Phone name</label>
//               <input id='name' value={form.name} onChange={update('name')} placeholder='iQOO 13' />
//             </div>
//             <div className='field'>
//               <label htmlFor='brand'>Brand</label>
//               <select id='brand' value={form.brand} onChange={update('brand')}>
//                 {brands.map((b) => <option key={b}>{b}</option>)}
//               </select>
//             </div>
//             <div className='field'>
//               <label htmlFor='romType'>ROM type</label>
//               <select id='romType' value={form.romType} onChange={update('romType')}>
//                 <option>China ROM</option>
//                 <option>Global ROM</option>
//               </select>
//             </div>
//             <div className='field admin-wide'>
//               <label htmlFor='description'>Description</label>
//               <textarea id='description' rows='4' value={form.description} onChange={update('description')} />
//             </div>
//           </div>
//         </section>

//         {/* Price */}
//         <section className='admin-section'>
//           <h3>Price</h3>
//           <div className='admin-grid'>
//             <div className='field'>
//               <label htmlFor='price'>Base price (₱)</label>
//               <input id='price' type='number' min='0' value={form.price} onChange={update('price')} placeholder='25000' />
//               <span className='small muted'>Used by any option that has no price of its own.</span>
//             </div>
//             <div className='field'>
//               <label htmlFor='oldPrice'>Old price (₱), optional</label>
//               <input id='oldPrice' type='number' min='0' value={form.oldPrice} onChange={update('oldPrice')} />
//               <span className='small muted'>Fill this to show a sale tag.</span>
//             </div>
//           </div>
//         </section>

//         {/* Options: color + memory + storage, each with price, stock and photo */}
//         <section className='admin-section'>
//           <h3>Options</h3>
//           <p className='small muted'>
//             One row for each color, RAM and storage combination you sell. Each row has its own stock and photo.
//             Choose one row as the Main photo shown in the shop.
//           </p>

//           {options.map((o, i) => (
//             <div key={i} className='vopt'>
//               <label className='vopt__photo'>
//                 {o.photo ? (
//                   <>
//                     <img src={o.photo.preview} alt='' />
//                     <button type='button' onClick={(e) => { e.preventDefault(); clearPhoto(i) }} aria-label='Remove photo'>
//                       <X size={14} strokeWidth={1.5} />
//                     </button>
//                   </>
//                 ) : (
//                   <span><ImagePlus size={22} strokeWidth={1.5} /><br />Add photo</span>
//                 )}
//                 <input type='file' accept='image/*' onChange={setPhoto(i)} hidden />
//               </label>

//               <div>
//                 <div className='vopt__fields'>
//                   <div className='field'>
//                     <label htmlFor={`color-${i}`}>Color</label>
//                     <input id={`color-${i}`} value={o.color} onChange={updateOption(i, 'color')} placeholder='Black' />
//                   </div>
//                   <div className='field'>
//                     <label htmlFor={`ram-${i}`}>RAM (GB)</label>
//                     <input id={`ram-${i}`} type='number' min='1' value={o.ram} onChange={updateOption(i, 'ram')} placeholder='12' />
//                   </div>
//                   <div className='field'>
//                     <label htmlFor={`storage-${i}`}>Storage (GB)</label>
//                     <input id={`storage-${i}`} type='number' min='1' value={o.storage} onChange={updateOption(i, 'storage')} placeholder='256' />
//                   </div>
//                   <div className='field'>
//                     <label htmlFor={`price-${i}`}>Price (₱)</label>
//                     <input id={`price-${i}`} type='number' min='0' value={o.price} onChange={updateOption(i, 'price')} placeholder='Base price' />
//                   </div>
//                   <div className='field'>
//                     <label htmlFor={`stock-${i}`}>Stock</label>
//                     <input id={`stock-${i}`} type='number' min='0' value={o.stock} onChange={updateOption(i, 'stock')} placeholder='10' />
//                   </div>
//                 </div>

//                 <div className='vopt__bar'>
//                   <label className='vopt__main'>
//                     <input type='radio' name='mainOption' checked={mainIdx === i} onChange={() => setMainIdx(i)} />
//                     Main photo
//                   </label>
//                   <button type='button' className='vopt__link small' onClick={() => copyOption(i)}>
//                     <Copy size={14} strokeWidth={1.5} /> Duplicate
//                   </button>
//                   {options.length > 1 && (
//                     <button type='button' className='vopt__link small' onClick={() => removeOption(i)}>
//                       <X size={14} strokeWidth={1.5} /> Remove
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}

//           <button type='button' className='btn btn-secondary admin-add' onClick={addOption}>
//             <Plus size={16} strokeWidth={1.5} /> Add option
//           </button>
//         </section>

//         {/* Specs */}
//         <section className='admin-section'>
//           <h3>Specs</h3>
//           <div className='admin-grid'>
//             <div className='field'>
//               <label htmlFor='chipset'>Chipset</label>
//               <input id='chipset' value={form.chipset} onChange={update('chipset')} placeholder='Snapdragon 8 Elite' />
//             </div>
//             <div className='field'>
//               <label htmlFor='display'>Display</label>
//               <input id='display' value={form.display} onChange={update('display')} placeholder='6.82" AMOLED 144Hz' />
//             </div>
//             <div className='field'>
//               <label htmlFor='battery'>Battery</label>
//               <input id='battery' value={form.battery} onChange={update('battery')} placeholder='6150 mAh, 120W' />
//             </div>
//             <div className='field'>
//               <label htmlFor='camera'>Camera</label>
//               <input id='camera' value={form.camera} onChange={update('camera')} placeholder='50MP main' />
//             </div>
//           </div>
//         </section>

//         {/* Availability */}
//         <section className='admin-section'>
//           <h3>Availability</h3>
//           <label className='check-row'>
//             <input type='checkbox' checked={form.soldOut} onChange={update('soldOut')} />
//             <span>Mark as sold out</span>
//           </label>
//         </section>

//         {error && <p className='form-error' role='alert'>{error}</p>}

//         <div className='admin-actions'>
//           <button type='submit' className='btn btn-primary' disabled={saving}>
//             {saving ? 'Saving…' : existing ? 'Save changes' : 'Add phone'}
//           </button>
//           <button type='button' className='btn btn-secondary' onClick={() => navigate('/admin/products')}>
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   )
// }

// export default AdminProductForm


import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";

const emptyForm = {
  name: "",
  brand_id: "",
  base_price: "",
  description: "",
  rom_type: "China ROM",
  chipset: "",
  display: "",
  battery: "",
  camera: "",
  is_active: 1,
};

const emptyOption = () => ({
  color: "Default",
  ram_gb: 8,
  storage_gb: 256,
  price: "",
  stock_qty: 10,
  image_path: "",
});

function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(emptyForm);
  const [options, setOptions] = useState([emptyOption()]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const bRes = await fetch("http://localhost:5000/api/brands");
        const bData = await bRes.json();
        setBrands(bData);

        if (isEdit) {
          const pRes = await fetch(`http://localhost:5000/api/products/${id}`);
          if (!pRes.ok) throw new Error("Product not found");
          const pData = await pRes.json();
          setForm(pData);
          setOptions(pData.variants || [emptyOption()]);
        } else if (bData.length > 0) {
          setForm((f) => ({ ...f, brand_id: bData[0].brand_id }));
        }
      } catch (err) {
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [id, isEdit]);

  const update = (field) => (e) =>
    setForm({
      ...form,
      [field]:
        e.target.type === "checkbox"
          ? e.target.checked
            ? 1
            : 0
          : e.target.value,
    });

  const updateOption = (i, field) => (e) =>
    setOptions(
      options.map((o, idx) =>
        idx === i ? { ...o, [field]: e.target.value } : o,
      ),
    );

  const addOption = () => setOptions([...options, emptyOption()]);

  const removeOption = (i) => {
    if (options.length > 1) setOptions(options.filter((_, idx) => idx !== i));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Please enter the phone name.");

    setSaving(true);
    try {
      const url = isEdit
        ? `http://localhost:5000/api/products/${id}`
        : "http://localhost:5000/api/products";
      const method = isEdit ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, variants: options }),
      });

      if (response.ok) navigate("/admin/products");
      else setError("Failed to save product.");
    } catch (err) {
      setError("Connection error.");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div className="admin-page">
        <p>Loading...</p>
      </div>
    );

  return (
    <div className="admin-page">
      <Link to="/admin/products" className="small accent-link admin-back">
        <ArrowLeft size={16} /> Back to products
      </Link>
      <h2>{isEdit ? "Edit phone" : "Add a phone"}</h2>

      <form className="admin-form" onSubmit={handleSubmit} noValidate>
        <section className="admin-section">
          <h3>Basic info</h3>
          <div className="admin-grid">
            <div className="field admin-wide">
              <label>Phone name</label>
              <input
                value={form.name}
                onChange={update("name")}
                placeholder="e.g. iQOO 13"
              />
            </div>
            <div className="field">
              <label>Brand</label>
              <select value={form.brand_id} onChange={update("brand_id")}>
                {brands.map((b) => (
                  <option key={b.brand_id} value={b.brand_id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>ROM type</label>
              <select value={form.rom_type} onChange={update("rom_type")}>
                <option value="China ROM">China ROM</option>
                <option value="Global ROM">Global ROM</option>
              </select>
            </div>
            <div className="field admin-wide">
              <label>Description</label>
              <textarea
                rows="4"
                value={form.description}
                onChange={update("description")}
              />
            </div>
          </div>
        </section>

        <section className="admin-section">
          <h3>Price</h3>
          <div className="field">
            <label>Base price</label>
            <input
              type="number"
              min="1"
              step="0.01"
              value={form.base_price}
              onChange={update("base_price")}
              placeholder="e.g. 29999"
            />
          </div>
        </section>

        <section className="admin-section">
          <h3>Specs</h3>
          <div className="admin-grid">
            <div className="field">
              <label>Chipset</label>
              <input value={form.chipset} onChange={update("chipset")} />
            </div>
            <div className="field">
              <label>Display</label>
              <input value={form.display} onChange={update("display")} />
            </div>
            <div className="field">
              <label>Battery</label>
              <input value={form.battery} onChange={update("battery")} />
            </div>
            <div className="field">
              <label>Camera</label>
              <input value={form.camera} onChange={update("camera")} />
            </div>
          </div>
        </section>

        <section className="admin-section">
          <h3>Variants</h3>
          {options.map((o, i) => (
            <div key={i} className="vopt">
              <div className="vopt__photo">
                {o.image_path ? (
                  <img src={o.image_path} alt="Product preview" />
                ) : (
                  <span>No image</span>
                )}
              </div>

              <div className="vopt__fields">
                <div className="field">
                  <label>Color</label>
                  <input value={o.color} onChange={updateOption(i, "color")} />
                </div>
                <div className="field">
                  <label>RAM (GB)</label>
                  <input
                    type="number"
                    value={o.ram_gb}
                    onChange={updateOption(i, "ram_gb")}
                  />
                </div>
                <div className="field">
                  <label>Storage (GB)</label>
                  <input
                    type="number"
                    value={o.storage_gb}
                    onChange={updateOption(i, "storage_gb")}
                  />
                </div>
                <div className="field">
                  <label>Stock</label>
                  <input
                    type="number"
                    value={o.stock_qty}
                    onChange={updateOption(i, "stock_qty")}
                  />
                </div>
                <div className="field">
                  <label>Image URL</label>
                  <input
                    value={o.image_path}
                    onChange={updateOption(i, "image_path")}
                  />
                </div>
              </div>

              {options.length > 1 && (
                <button
                  type="button"
                  className="link-btn"
                  style={{
                    color: "red",
                    gridColumn: "1 / -1",
                    justifySelf: "start",
                  }}
                  onClick={() => removeOption(i)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={addOption}
          >
            <Plus size={16} /> Add variant
          </button>
        </section>

        {/* <section className='admin-section'>
          <h3>Variants</h3>
          {options.map((o, i) => (
            <div key={i} className='vopt' style={{ borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
              <div className='vopt__fields' style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
                <div className='field'><label>Color</label><input value={o.color} onChange={updateOption(i, 'color')} /></div>
                <div className='field'><label>RAM (GB)</label><input type='number' value={o.ram_gb} onChange={updateOption(i, 'ram_gb')} /></div>
                <div className='field'><label>Storage (GB)</label><input type='number' value={o.storage_gb} onChange={updateOption(i, 'storage_gb')} /></div>
                <div className='field'><label>Stock</label><input type='number' value={o.stock_qty} onChange={updateOption(i, 'stock_qty')} /></div>
                <div className='field'><label>Image URL</label><input value={o.image_path} onChange={updateOption(i, 'image_path')} /></div>
              </div>
              {options.length > 1 && <button type='button' className='link-btn' style={{color:'red'}} onClick={() => removeOption(i)}>Remove</button>}
            </div>
          ))}
          <button type='button' className='btn btn-secondary' onClick={addOption}><Plus size={16} /> Add variant</button>
        </section> */}

        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}

export default AdminProductForm;

