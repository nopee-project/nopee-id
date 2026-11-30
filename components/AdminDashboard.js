'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '../lib/supabase-client';
import { createSlug, formatRp } from '../lib/data';
import AdminSettingsModal from './AdminSettingsModal';

// Admin dashboard — port of the live AdminPage.tsx, dark theme.
// Fixes vs live admin: (a) slug auto-generated from name but EDITABLE,
// (b) name/price/category required with validation, (c) delete confirms.
export default function AdminDashboard() {
  const router = useRouter();
  const supabaseRef = useRef(null);
  const supabase = () => (supabaseRef.current ||= createClient());

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('created_at');
  const [sortDirection, setSortDirection] = useState('desc');
  const [filterCategory, setFilterCategory] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formError, setFormError] = useState('');
  const formRef = useRef(null);
  const nameInputRef = useRef(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [currentImage, setCurrentImage] = useState('');
  const [previewImage, setPreviewImage] = useState('');
  const logoutTimer = useRef(null);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const formatPrice = (value) => value.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase().auth.getSession();
      if (!session) { router.replace('/login'); return; }
      fetchProducts();
      fetchCategories();
    };
    checkSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 10-minute inactivity auto-logout, like the live admin.
  useEffect(() => {
    const events = ['mousemove', 'mousedown', 'keypress', 'scroll', 'touchstart'];
    const resetLogoutTimer = () => {
      if (logoutTimer.current) clearTimeout(logoutTimer.current);
      logoutTimer.current = window.setTimeout(async () => {
        alert('Session berakhir karena tidak ada aktivitas selama 10 menit');
        await supabase().auth.signOut();
        window.location.href = '/login';
      }, 10 * 60 * 1000);
    };
    resetLogoutTimer();
    events.forEach((e) => window.addEventListener(e, resetLogoutTimer));
    return () => {
      events.forEach((e) => window.removeEventListener(e, resetLogoutTimer));
      if (logoutTimer.current) clearTimeout(logoutTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase().from('products').select('*').order('created_at', { ascending: false });
    if (error) { console.error(error); return; }
    setProducts(data || []);
  };

  const fetchCategories = async () => {
    const { data, error } = await supabase().from('categories').select('*').order('name');
    if (error) { console.error(error); return; }
    setCategories(data || []);
  };

  const addCategory = async () => {
    const categoryName = newCategory.trim();
    if (!categoryName) return;
    const existing = categories.find((item) => item.name.toLowerCase() === categoryName.toLowerCase());
    if (existing) { alert('Kategori sudah ada'); return; }
    const { error } = await supabase().from('categories').insert([{ name: categoryName, slug: createSlug(categoryName) }]);
    if (error) { alert(error.message); return; }
    setCategory(categoryName);
    setNewCategory('');
    await fetchCategories();
    alert('Kategori berhasil ditambahkan');
  };

  const deleteCategory = async (categoryItem) => {
    const { count } = await supabase().from('products').select('*', { count: 'exact', head: true }).eq('category', categoryItem.name);
    if ((count || 0) > 0) { alert('Ada produk dalam kategori ini, pindahkan ke kategori lain terlebih dahulu.'); return; }
    if (!confirm(`Hapus kategori "${categoryItem.name}" ?`)) return;
    const { error } = await supabase().from('categories').delete().eq('id', categoryItem.id);
    if (error) { alert(error.message); return; }
    fetchCategories();
    alert('Kategori berhasil dihapus');
  };

  const onNameChange = (value) => {
    setName(value);
    if (!slugTouched) setSlug(createSlug(value));
  };

  const saveProduct = async () => {
    setFormError('');
    // Fix (b): name / price / category are required.
    if (!name.trim()) { setFormError('Nama produk wajib diisi.'); return; }
    const priceNum = Number(price.replace(/\./g, ''));
    if (!priceNum || priceNum <= 0) { setFormError('Harga wajib diisi dan harus lebih dari 0.'); return; }
    if (!category) { setFormError('Pilih kategori.'); return; }
    const finalSlug = (slug.trim() || createSlug(name));
    try {
      let imageUrl = currentImage;
      if (imageFile) {
        if (editingId && currentImage) {
          const oldImagePath = decodeURIComponent(currentImage.split('/product-images/')[1] || '');
          if (oldImagePath) {
            const { error: deleteError } = await supabase().storage.from('product-images').remove([oldImagePath]);
            console.error('DELETE OLD IMAGE ERROR:', deleteError);
          }
        }
        const fileName = `${Date.now()}-${imageFile.name}`;
        const { error: uploadError } = await supabase().storage.from('product-images').upload(fileName, imageFile);
        if (uploadError) { alert(uploadError.message); return; }
        const { data } = supabase().storage.from('product-images').getPublicUrl(fileName);
        imageUrl = data.publicUrl;
      }
      let error;
      if (editingId) {
        const result = await supabase().from('products').update({
          name, slug: finalSlug, price: priceNum, category, description, image: imageUrl,
        }).eq('id', editingId);
        error = result.error;
      } else {
        if (!imageFile) { setFormError('Pilih gambar terlebih dahulu.'); return; }
        const result = await supabase().from('products').insert([
          { name, slug: finalSlug, price: priceNum, category, description, image: imageUrl },
        ]);
        error = result.error;
      }
      if (error) { alert(error.message); return; }
      fetchProducts();
      alert(editingId ? 'Produk berhasil diupdate' : 'Produk berhasil ditambahkan');
      resetForm();
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan');
    }
  };

  const resetForm = () => {
    setName(''); setSlug(''); setSlugTouched(false); setPrice(''); setCategory('');
    setDescription(''); setImageFile(null); setEditingId(null);
    setCurrentImage(''); setPreviewImage(''); setFormError(''); setShowForm(false);
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setShowForm(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      nameInputRef.current?.focus();
    }, 100);
    setName(product.name || '');
    setSlug(product.slug || '');
    setSlugTouched(true);
    setPrice(Number(product.price).toLocaleString('id-ID'));
    setCategory(product.category || '');
    setDescription(product.description || '');
    setCurrentImage(product.image || '');
    setPreviewImage('');
    setFormError('');
  };

  // Fix (c): delete always asks for confirmation first.
  const deleteProduct = async (product) => {
    if (!confirm(`Hapus ${product.name}?`)) return;
    if (product.image) {
      const imagePath = decodeURIComponent(product.image.split('/product-images/')[1] || '');
      if (imagePath) await supabase().storage.from('product-images').remove([imagePath]);
    }
    const { error } = await supabase().from('products').delete().eq('id', product.id);
    if (error) { alert(error.message); return; }
    fetchProducts();
    alert('Produk berhasil dihapus');
  };

  const logout = async () => {
    await supabase().auth.signOut();
    router.replace('/login');
  };

  const filteredProducts = products
    .filter((product) => {
      const matchSearch = product.name?.toLowerCase().includes(search.toLowerCase());
      const matchCategory = !filterCategory || product.category === filterCategory;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      let result = 0;
      if (sortField === 'name') result = a.name.localeCompare(b.name);
      if (sortField === 'price') result = a.price - b.price;
      if (sortField === 'category') result = a.category.localeCompare(b.category);
      if (sortField === 'created_at') result = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      return sortDirection === 'asc' ? result : -result;
    });

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="admin-page">
      <div className="admin-inner">
        <div className="admin-head">
          <h1>Dashboard Admin Nopee</h1>
          <div className="admin-head-actions">
            <button onClick={() => setShowSettings(true)} className="admin-btn">Settings</button>
            <button onClick={logout} className="admin-btn admin-btn-danger">Logout</button>
          </div>
        </div>

        <button onClick={() => (showForm ? resetForm() : setShowForm(true))} className="admin-toggle-form">
          {showForm ? 'Tutup Form Produk' : '+ Tambah Produk'}
        </button>

        {showForm && (
          <div ref={formRef} className="admin-form">
            <label htmlFor="admin-name">Nama Produk *</label>
            <input ref={nameInputRef} id="admin-name" placeholder="Nama Produk" value={name} onChange={(e) => onNameChange(e.target.value)} />
            <label htmlFor="admin-slug">Slug (otomatis dari nama, bisa diedit)</label>
            <input id="admin-slug" placeholder="slug-produk" value={slug} onChange={(e) => { setSlug(e.target.value); setSlugTouched(true); }} />
            <label htmlFor="admin-price">Harga *</label>
            <input id="admin-price" placeholder="Harga" value={price} onChange={(e) => setPrice(formatPrice(e.target.value))} />
            <button type="button" onClick={() => setShowCategoryManager(true)} className="admin-btn" style={{ marginBottom: 16, padding: '12px 16px' }}>Kelola Kategori</button>
            <label htmlFor="admin-category">Kategori *</label>
            <select id="admin-category" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Pilih Kategori</option>
              {categories.map((item) => (
                <option key={item.id} value={item.name}>{item.name}</option>
              ))}
            </select>
            <label htmlFor="admin-desc">Deskripsi</label>
            <textarea id="admin-desc" placeholder="Deskripsi" value={description} onChange={(e) => setDescription(e.target.value)} />
            {editingId && (
              <div className="admin-preview">
                <p>Preview Gambar</p>
                <img src={previewImage || currentImage} alt="Preview" />
              </div>
            )}
            <div className="admin-file-row">
              <label htmlFor="image-upload" className="admin-file-label">Pilih Gambar</label>
              <span>{imageFile ? imageFile.name : 'Belum ada file dipilih'}</span>
              <input id="image-upload" type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setImageFile(file);
                setPreviewImage(URL.createObjectURL(file));
              }} />
            </div>
            {formError ? <p className="admin-form-error">{formError}</p> : null}
            <button onClick={saveProduct} className="btn">{editingId ? 'Update Produk' : 'Simpan Produk'}</button>
          </div>
        )}

        <div className="admin-list">
          <h2>Daftar Produk</h2>
          <div className="admin-controls">
            <input type="text" placeholder="Cari produk..." value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} />
            <select value={filterCategory} onChange={(e) => { setFilterCategory(e.target.value); setCurrentPage(1); }}>
              <option value="">Semua Kategori</option>
              {categories.map((item) => (
                <option key={item.id} value={item.name}>{item.name}</option>
              ))}
            </select>
            <select value={`${sortField}-${sortDirection}`} onChange={(e) => {
              const [field, direction] = e.target.value.split('-');
              setSortField(field); setSortDirection(direction);
            }}>
              <option value="created_at-desc">Terbaru</option>
              <option value="created_at-asc">Terlama</option>
              <option value="name-asc">Nama A-Z</option>
              <option value="name-desc">Nama Z-A</option>
              <option value="price-asc">Harga Termurah</option>
              <option value="price-desc">Harga Termahal</option>
            </select>
            <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: 64 }}>No</th>
                  <th>Foto</th>
                  <th>Nama Produk</th>
                  <th>Kategori</th>
                  <th className="right">Harga</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {paginatedProducts.map((product, index) => (
                  <tr key={product.id}>
                    <td className="muted">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td><img src={product.image} alt={product.name} className="admin-thumb" /></td>
                    <td style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{product.name}</td>
                    <td className="muted" style={{ whiteSpace: 'nowrap' }}>{product.category}</td>
                    <td className="right" style={{ whiteSpace: 'nowrap', fontWeight: 500 }}>{formatRp(product.price)}</td>
                    <td>
                      <div className="admin-actions">
                        <button onClick={() => startEdit(product)} className="admin-btn admin-btn-blue">Edit</button>
                        <button onClick={() => deleteProduct(product)} className="admin-btn admin-btn-danger">Hapus</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="admin-count">Menampilkan {paginatedProducts.length} dari {filteredProducts.length} produk</div>
            <div className="admin-pagination">
              <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}>Prev</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button key={page} onClick={() => setCurrentPage(page)} className={currentPage === page ? 'active' : ''}>{page}</button>
              ))}
              <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>Next</button>
            </div>
          </div>

          {showCategoryManager && (
            <div className="modal-overlay">
              <div className="modal-box">
                <div className="modal-head">
                  <h3>Kelola Kategori</h3>
                  <button className="modal-close" onClick={() => setShowCategoryManager(false)}>✕</button>
                </div>
                <div className="modal-row">
                  <input type="text" placeholder="Kategori baru" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
                  <button onClick={addCategory} className="admin-btn admin-btn-gold">Tambah</button>
                </div>
                <div className="modal-list">
                  {categories.map((item) => (
                    <div key={item.id} className="modal-list-item">
                      <span>{item.name}</span>
                      <button onClick={() => deleteCategory(item)} className="admin-btn admin-btn-danger">Hapus</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <AdminSettingsModal open={showSettings} onClose={() => setShowSettings(false)} />
        </div>
      </div>
    </div>
  );
}
