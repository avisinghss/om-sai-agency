import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Trash2, Edit3, Lock, Eye, EyeOff, XCircle } from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function AdminView({ products }) {
  const navigate = useNavigate();
  
  // Auth states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Form states
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Sauces & Condiments');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  // 🔄 Editing Mode Tracker State
  const [editingItemId, setEditingItemId] = useState(null);

  const targetMasterPassword = "admin123"; // 👈 Your secret admin password

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (passwordInput === targetMasterPassword) {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect admin pass key. Please verify security parameters.');
    }
  };

  // 📥 Loads an item's current details back into the form for editing
  const startEditing = (item) => {
    setEditingItemId(item.id);
    setName(item.name);
    setCategory(item.category);
    // Strip the ₹ symbol if it's there so editing the raw number is clean
    setPrice(item.price ? item.price.replace('₹', '') : '');
    setDescription(item.description || '');
    setImage(item.image || '');
  };

  // ❌ Cancels editing mode and clears form
  const cancelEditing = () => {
    setEditingItemId(null);
    setName(''); setPrice(''); setDescription(''); setImage('');
  };

  // ➕/💾 Unified Function to handle BOTH Adding New Items and Updating Existing Items
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price) return;

    const formattedPrice = price.startsWith('₹') ? price : `₹${price}`;
    const fallbackImage = image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600";
    const productPayload = {
      name,
      category,
      price: formattedPrice,
      description: description || "No product details added.",
      image: fallbackImage
    };

    try {
      if (editingItemId) {
        // 🔄 UPDATE MODE: Changes an item that already exists
        const { error } = await supabase
          .from('products')
          .update(productPayload)
          .eq('id', editingItemId);

        if (error) {
          alert(`Update Error: ${error.message}`);
          return;
        }
        alert('Product details successfully updated in Cloud Database!');
      } else {
        // ➕ INSERT MODE: Adds a completely brand new item
        const { error } = await supabase
          .from('products')
          .insert([productPayload]);

        if (error) {
          alert(`Supabase Insert Error: ${error.message}`);
          return;
        }
        alert('Product successfully added to Cloud Database!');
      }

      // Reset form and leave editing mode on complete success
      cancelEditing();
    } catch (err) {
      console.error('System Exception:', err);
      alert(`System Error: ${err.message}`);
    }
  };

  // 🗑️ Function to handle deleting items
  const handleDeleteItem = async (id) => {
    if (confirm('Are you sure you want to delete this product forever from the cloud?')) {
      try {
        const { error } = await supabase
          .from('products')
          .delete()
          .eq('id', id);

        if (error) {
          alert(`Delete Error: ${error.message}`);
          return;
        }
        
        // If we happen to delete the item currently being edited, clear the form
        if (editingItemId === id) cancelEditing();
        
        alert('Product deleted successfully from Cloud Database!');
      } catch (error) {
        console.error('Error deleting item:', error.message);
        alert('Failed to delete item from cloud backend.');
      }
    }
  };

  // --- RENDER SCREEN 1: SECURE GATEKEEPER LOGIN PORTAL ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-950 w-full max-w-sm rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-blue-900/30 border border-blue-500/30 rounded-xl flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6 text-blue-400" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Admin Authentication</h1>
            <p className="text-xs text-slate-500">Access parameters restricted to authorized managers only.</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"}
                value={passwordInput} 
                onChange={e => setPasswordInput(e.target.value)} 
                placeholder="Enter Access Password" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:border-blue-500 text-white"
                required 
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {authError && <p className="text-[11px] text-red-400 leading-normal font-medium">{authError}</p>}

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-600/10">
              Verify Credentials
            </button>
          </form>

          <button onClick={() => navigate('/')} className="w-full text-center text-xs text-slate-400 hover:text-white font-medium transition-colors">
            ← Cancel and Return to Store
          </button>
        </div>
      </div>
    );
  }

  // --- RENDER SCREEN 2: AUTHENTICATED MANAGEMENT DESK ---
  return (
    <div className="min-h-screen bg-slate-100 font-sans p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white p-6 rounded-2xl border border-slate-200 shadow-sm gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">🔧 Sourcing Admin Desk</h1>
            <p className="text-xs text-slate-500 mt-1">Configure retail inventory listings and pricing metrics natively.</p>
          </div>
          <button onClick={() => navigate('/')} className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl self-start sm:self-center transition-colors">
            ← Exit Admin Desk
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* FORMS INTERFACE */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-600" /> 
                {editingItemId ? 'Edit Saved Product' : 'Add New Product'}
              </h2>
              {editingItemId && (
                <button 
                  onClick={cancelEditing} 
                  className="text-slate-400 hover:text-slate-600 text-xs flex items-center gap-1 font-medium"
                >
                  <XCircle className="w-4 h-4" /> Cancel
                </button>
              )}
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Product Title *</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Sassy Garlic Dip" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Target Category *</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
                  <option value="Sauces & Condiments">Sauces & Condiments</option>
                  <option value="Fresh Produce">Fresh Produce</option>
                  <option value="Beverages">Beverages</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Wholesale Price (₹) *</label>
                <input type="text" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g., 45.00" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Image URL</label>
                <input type="url" value={image} onChange={e => setImage(e.target.value)} placeholder="https://..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Product Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-500 resize-none"></textarea>
              </div>
              <button 
                type="submit" 
                className={`w-full text-white font-bold text-xs py-3 rounded-xl transition-all ${editingItemId ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}
              >
                {editingItemId ? 'Save Changes Now' : 'Publish Product Live'}
              </button>
            </form>
          </div>

          {/* ACTIVE LOG DISPLAY BOX */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">Active Catalog Master ({products?.length || 0} Items)</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                    <th className="py-3 px-2">Item Details</th>
                    <th className="py-3 px-2">Category</th>
                    <th className="py-3 px-2">Wholesale Rate</th>
                    <th className="py-3 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm">
                  {products && products.map((item) => (
                    <tr key={item.id} className={`transition-colors ${editingItemId === item.id ? 'bg-amber-50/70' : 'hover:bg-slate-50/50'}`}>
                      <td className="py-3 px-2 flex items-center gap-3">
                        <img src={item.image} alt="" className="w-8 h-8 rounded-md object-cover bg-slate-100 border" />
                        <div>
                          <div className="font-bold text-slate-900 leading-tight">{item.name}</div>
                          <div className="text-[10px] text-slate-400 line-clamp-1 max-w-[180px] mt-0.5">{item.description}</div>
                        </div>
                      </td>
                      <td className="py-3 px-2"><span className="text-[10px] font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded">{item.category}</span></td>
                      <td className="py-3 px-2 font-mono font-bold text-slate-700">{item.price ? (item.price.startsWith('₹') ? item.price : `₹${item.price}`) : '₹0'}</td>
                      <td className="py-3 px-2 text-right space-x-1">
                        {/* 📝 Edit Button */}
                        <button 
                          onClick={() => startEditing(item)} 
                          className="p-1.5 text-slate-400 hover:text-amber-500 rounded-lg hover:bg-amber-50 transition-colors"
                          title="Edit item"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {/* 🗑️ Delete Button */}
                        <button 
                          onClick={() => handleDeleteItem(item.id)} 
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                          title="Delete item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}