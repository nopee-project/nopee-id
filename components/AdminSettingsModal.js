'use client';
import { useEffect, useState } from 'react';
import { createClient } from '../lib/supabase-client';

// Social Links settings modal — port of the live AdminSettingsModal.tsx.
// Edits are saved with "Save All" (update per row); "+ Tambah Link" adds a
// new row, Delete removes a row (with confirmation).
export default function AdminSettingsModal({ open, onClose }) {
  const [loading, setLoading] = useState(false);
  const [links, setLinks] = useState([]);

  useEffect(() => {
    if (open) loadLinks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  async function loadLinks() {
    const supabase = createClient();
    const { data, error } = await supabase.from('social_links').select('*').order('sort_order');
    if (error) { alert(error.message); return; }
    setLinks(data || []);
  }

  async function saveAll() {
    setLoading(true);
    const supabase = createClient();
    for (const link of links) {
      const { error } = await supabase.from('social_links').update({
        name: link.name, url: link.url, icon: link.icon,
        sort_order: link.sort_order, is_active: link.is_active,
      }).eq('id', link.id);
      if (error) { setLoading(false); alert(error.message); return; }
    }
    setLoading(false);
    alert('Semua perubahan disimpan');
    onClose();
  }

  async function addLink() {
    const supabase = createClient();
    const { error } = await supabase.from('social_links').insert({
      name: 'New', url: '', icon: '', sort_order: links.length + 1, is_active: true,
    });
    if (error) { alert(error.message); return; }
    loadLinks();
  }

  async function deleteLink(id) {
    if (!confirm('Hapus link ini?')) return;
    const supabase = createClient();
    const { error } = await supabase.from('social_links').delete().eq('id', id);
    if (error) { alert(error.message); return; }
    loadLinks();
  }

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box wide">
        <div className="modal-head">
          <h2>Social Links</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <button onClick={addLink} className="admin-btn admin-btn-gold" style={{ marginBottom: 24, padding: '8px 16px' }}>+ Tambah Link</button>
        {links.map((link, index) => (
          <div key={link.id} className="social-link-card">
            <input value={link.name} placeholder="Nama" onChange={(e) => {
              const a = [...links]; a[index].name = e.target.value; setLinks(a);
            }} />
            <input value={link.url} placeholder="URL" onChange={(e) => {
              const a = [...links]; a[index].url = e.target.value; setLinks(a);
            }} />
            <input value={link.icon} placeholder="Icon" onChange={(e) => {
              const a = [...links]; a[index].icon = e.target.value; setLinks(a);
            }} />
            <div className="social-link-row">
              <input type="number" value={link.sort_order} onChange={(e) => {
                const a = [...links]; a[index].sort_order = Number(e.target.value); setLinks(a);
              }} />
              <label>
                <input type="checkbox" checked={link.is_active} onChange={(e) => {
                  const a = [...links]; a[index].is_active = e.target.checked; setLinks(a);
                }} /> Active
              </label>
              <button onClick={() => deleteLink(link.id)} className="admin-btn admin-btn-danger" style={{ marginLeft: 'auto' }}>Delete</button>
            </div>
          </div>
        ))}
        <div className="modal-actions">
          <button onClick={onClose} className="admin-btn">Cancel</button>
          <button disabled={loading} onClick={saveAll} className="admin-btn admin-btn-gold">{loading ? 'Saving...' : 'Save All'}</button>
        </div>
      </div>
    </div>
  );
}
