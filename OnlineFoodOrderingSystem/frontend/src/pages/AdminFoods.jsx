import { useState, useEffect, useRef, useMemo } from "react";
import api from "../api";
import Loader from "../components/Loader";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

const IMG_BASE = "http://localhost:5000/uploads/";

const emptyForm = {
  category_id: "",
  name: "",
  description: "",
  price: "",
  is_available: true,
};

const CATEGORY_ICONS = {
  starters: "🥗",
  "main course": "🍛",
  "pizza & burger": "🍕",
  beverages: "🥤",
  desserts: "🍮",
};
function getCatIcon(name) {
  return CATEGORY_ICONS[name?.toLowerCase()] ?? "🍽️";
}

function AdminFoods() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [foods, setFoods]           = useState([]);
  const [categories, setCategories] = useState([]);
  const [restaurant, setRestaurant] = useState(null);

  const [form, setForm]             = useState(emptyForm);
  const [imageFile, setImageFile]   = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [editId, setEditId]         = useState(null);
  const [loading, setLoading]       = useState(true);
  const [saving, setSaving]         = useState(false);
  const [panelOpen, setPanelOpen]   = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toggling, setToggling]     = useState(null);
  const [filterCat, setFilterCat]   = useState("");
  const [search, setSearch]         = useState("");

  // Hotel Profile Edit State
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: "",
    cuisines: "",
    offer_text: "",
    address: "",
    delivery_time: "",
    price_for_two: 400,
  });

  const nameRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    loadCategories();
    loadFoods();
    if (user?.role === "hotel") {
      loadHotelProfile();
    }
  }, [user]);

  useEffect(() => {
    if (panelOpen) setTimeout(() => nameRef.current?.focus(), 80);
  }, [panelOpen]);

  async function loadCategories() {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  async function loadFoods() {
    try {
      const res = await api.get("/foods/all");
      setFoods(res.data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  }

  async function loadHotelProfile() {
    const hotelId = user?.restaurant_id || 1;
    try {
      const res = await api.get(`/restaurants/${hotelId}`);
      setRestaurant(res.data);
      setProfileForm({
        name: res.data.name || "",
        cuisines: res.data.cuisines || "",
        offer_text: res.data.offer_text || "",
        address: res.data.address || "",
        delivery_time: res.data.delivery_time || "20-25 min",
        price_for_two: res.data.price_for_two || 400,
      });
    } catch (err) {
      console.log(err);
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = ev => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  }

  function clearImage() {
    setImageFile(null);
    setImagePreview(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  function openAdd() {
    setEditId(null);
    setForm(emptyForm);
    clearImage();
    setExistingImage(null);
    setPanelOpen(true);
  }

  function startEdit(food) {
    setEditId(food.id);
    setForm({
      category_id: food.category_id,
      name: food.name,
      description: food.description || "",
      price: food.price,
      is_available: food.is_available === 1,
    });
    clearImage();
    setExistingImage(food.image || null);
    setPanelOpen(true);
  }

  function resetForm() {
    setForm(emptyForm);
    setEditId(null);
    clearImage();
    setExistingImage(null);
    setPanelOpen(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("category_id",  form.category_id);
      fd.append("name",         form.name);
      fd.append("description",  form.description);
      fd.append("price",        form.price);
      fd.append("is_available", String(form.is_available));
      if (imageFile) fd.append("image", imageFile);

      const config = { headers: { "Content-Type": "multipart/form-data" } };

      if (editId) {
        await api.put("/foods/" + editId, fd, config);
        showToast("Kitchen item updated ✓");
      } else {
        await api.post("/foods", fd, config);
        showToast("Kitchen item added ✓");
      }
      resetForm();
      loadFoods();
    } catch (err) {
      showToast(err.response?.data?.message || "Something went wrong", "error");
    }
    setSaving(false);
  }

  async function toggleAvailability(food) {
    setToggling(food.id);
    try {
      await api.put("/foods/" + food.id + "/availability");
      showToast(food.is_available ? "Marked Out of Stock" : "Marked In Stock", "info");
      loadFoods();
    } catch (err) {
      showToast("Could not change availability", "error");
    }
    setToggling(null);
  }

  async function confirmDelete(id) {
    try {
      await api.delete("/foods/" + id);
      showToast("Food item deleted");
      setDeleteConfirm(null);
      loadFoods();
    } catch (err) {
      showToast("Could not delete food item", "error");
      setDeleteConfirm(null);
    }
  }

  const filtered = useMemo(() => {
    let list = foods;
    if (filterCat) list = list.filter(f => f.category_id == filterCat);
    const q = search.trim().toLowerCase();
    if (q) list = list.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.description?.toLowerCase().includes(q) ||
      f.category_name?.toLowerCase().includes(q)
    );
    return list;
  }, [foods, filterCat, search]);

  const inStock  = foods.filter(f => f.is_available === 1).length;
  const outStock = foods.length - inStock;

  return (
    <div className="af-page">

      {/* ── HOTEL KITCHEN PARTNER HEADER (SWIGGY PARTNER) ── */}
      {user?.role === "hotel" && restaurant && (
        <div className="hk-partner-card">
          <div className="hk-partner-left">
            <span className="hk-icon">🏨</span>
            <div>
              <div className="hk-badge-row">
                <span className="hk-tag">SWIGGY PARTNER KITCHEN</span>
                <span className="hk-rating">★ {restaurant.rating}</span>
              </div>
              <h2 className="hk-name">{restaurant.name}</h2>
              <p className="hk-cuisines">Cuisines: <strong>{restaurant.cuisines}</strong></p>
              <p className="hk-addr">📍 Address: {restaurant.address} • ⏱️ {restaurant.delivery_time}</p>
              {restaurant.offer_text && (
                <div className="hk-offer-pill">🏷️ Active Offer: {restaurant.offer_text}</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── PAGE HEADER & STAT STRIP ─────────────────────── */}
      <div className="af-header">
        <div className="af-header-left">
          <span className="af-header-icon">🍳</span>
          <div>
            <h2 className="af-title">
              {user?.role === "hotel" ? "Kitchen Food Menu & Inventory" : "Manage Food Items"}
            </h2>
            <p className="af-subtitle">
              {user?.role === "hotel"
                ? "Upload photos, set prices, and control stock availability for your kitchen"
                : "Add, edit, and control item availability across all restaurants"}
            </p>
          </div>
        </div>

        <button className="af-add-btn" onClick={openAdd}>
          <span className="af-add-icon">+</span> Add New Dish
        </button>
      </div>

      {!loading && (
        <div className="af-stat-strip">
          <div className="af-stat">
            <span className="af-stat-num">{foods.length}</span>
            <span className="af-stat-label">Kitchen Items</span>
          </div>
          <div className="af-stat-div" />
          <div className="af-stat">
            <span className="af-stat-num af-stat-green">{inStock}</span>
            <span className="af-stat-label">In Stock</span>
          </div>
          <div className="af-stat-div" />
          <div className="af-stat">
            <span className="af-stat-num af-stat-red">{outStock}</span>
            <span className="af-stat-label">Out of Stock</span>
          </div>
        </div>
      )}

      {/* ── FILTER & SEARCH BAR ─────────────────────────────── */}
      {!loading && foods.length > 0 && (
        <div className="af-toolbar">
          <div className="af-filter-pills">
            <button className={`af-pill ${filterCat === "" ? "active" : ""}`} onClick={() => setFilterCat("")}>
              🍽️ All Items
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`af-pill ${filterCat == cat.id ? "active" : ""}`}
                onClick={() => setFilterCat(cat.id)}
              >
                {getCatIcon(cat.name)} {cat.name}
              </button>
            ))}
          </div>

          <div className="af-search-wrap">
            <span className="af-search-icon">🔍</span>
            <input
              className="af-search"
              type="text"
              placeholder="Search kitchen dishes…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="af-search-clear" onClick={() => setSearch("")}>✕</button>
            )}
          </div>
        </div>
      )}

      {/* ── ADD/EDIT MODAL ───────────────────────────────────── */}
      {panelOpen && (
        <div className="af-backdrop" onClick={e => { if (e.target === e.currentTarget) resetForm(); }}>
          <div className="af-panel" role="dialog" aria-modal="true">
            <div className="af-panel-header">
              <h3>{editId ? "✏️ Edit Kitchen Dish" : "➕ Add Kitchen Dish"}</h3>
              <button className="af-panel-close" onClick={resetForm}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="af-form" encType="multipart/form-data">
              <div className="af-form-group">
                <label className="af-label">Dish Photo Upload *</label>
                <div
                  className={`af-img-drop ${imagePreview || existingImage ? "has-img" : ""}`}
                  onClick={() => fileRef.current?.click()}
                >
                  {imagePreview ? (
                    <img src={imagePreview} alt="preview" className="af-img-preview" />
                  ) : existingImage ? (
                    <img src={IMG_BASE + existingImage} alt="current" className="af-img-preview" />
                  ) : (
                    <div className="af-img-placeholder">
                      <span className="af-img-icon">📷</span>
                      <span className="af-img-hint">Click to upload dish photo</span>
                      <span className="af-img-sub">JPG, PNG, WebP — max 5 MB</span>
                    </div>
                  )}
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageChange}
                />
              </div>

              <div className="af-form-row">
                <div className="af-form-group">
                  <label className="af-label">Category *</label>
                  <select
                    className="af-input"
                    name="category_id"
                    value={form.category_id}
                    onChange={handleChange}
                    required
                  >
                    <option value="">— Select Category —</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{getCatIcon(cat.name)} {cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="af-form-group">
                  <label className="af-label">Price (Rs.) *</label>
                  <input
                    className="af-input"
                    type="number"
                    step="1"
                    name="price"
                    placeholder="e.g. 250"
                    value={form.price}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="af-form-group">
                <label className="af-label">Dish Name *</label>
                <input
                  ref={nameRef}
                  className="af-input"
                  type="text"
                  name="name"
                  placeholder="e.g. Special Chicken Steam Momo"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="af-form-group">
                <label className="af-label">Description</label>
                <textarea
                  className="af-input af-textarea"
                  name="description"
                  placeholder="Short description of ingredients"
                  value={form.description}
                  onChange={handleChange}
                  rows={2}
                />
              </div>

              <div className="af-avail-row">
                <div className="af-avail-info">
                  <span className="af-avail-label">Kitchen Availability Status</span>
                  <span className="af-avail-hint">
                    {form.is_available ? "🟢 In Stock & Ready to Cook" : "🔴 Out of Stock / Sold Out"}
                  </span>
                </div>
                <button
                  type="button"
                  className={`af-toggle ${form.is_available ? "on" : "off"}`}
                  onClick={() => setForm(f => ({ ...f, is_available: !f.is_available }))}
                >
                  <span className="af-toggle-knob" />
                </button>
              </div>

              <div className="af-form-actions">
                <button type="submit" className="af-save-btn" disabled={saving}>
                  {saving ? "Saving…" : editId ? "Update Dish" : "Save to Kitchen Menu"}
                </button>
                <button type="button" className="af-cancel-btn" onClick={resetForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── FOOD CARDS GRID ─────────────────────────────────── */}
      {loading ? (
        <Loader text="Loading kitchen menu…" />
      ) : filtered.length === 0 ? (
        <div className="af-empty">
          <span className="af-empty-icon">🍳</span>
          <p>No dishes in your kitchen menu yet.</p>
          <button className="af-add-btn" onClick={openAdd}>Add First Dish</button>
        </div>
      ) : (
        <div className="af-grid">
          {filtered.map((food, i) => {
            const available = food.is_available === 1;

            return (
              <div
                className={`af-card ${available ? "" : "af-card-unavail"}`}
                key={food.id}
                style={{ "--i": i }}
              >
                <div className="af-card-banner">
                  {food.image ? (
                    <img src={IMG_BASE + food.image} alt={food.name} className="af-card-img" />
                  ) : (
                    <span className="af-card-emoji">{getCatIcon(food.category_name)}</span>
                  )}

                  <div className="af-card-banner-right">
                    <button
                      className={`af-avail-pill ${available ? "avail" : "unavail"}`}
                      onClick={() => toggleAvailability(food)}
                      disabled={toggling === food.id}
                    >
                      {available ? "✓ In Stock" : "✕ Out of Stock"}
                    </button>
                  </div>
                </div>

                <div className="af-card-body">
                  <span className="af-card-cat">{food.category_name}</span>
                  <h4 className="af-card-name">{food.name}</h4>
                  <p className="af-card-desc">{food.description || "No description provided."}</p>

                  <div className="af-card-footer">
                    <span className="af-card-price">Rs. {Number(food.price).toFixed(0)}</span>
                    <div className="af-card-actions">
                      <button className="af-edit-btn" onClick={() => startEdit(food)}>✏️</button>
                      <button className="af-del-btn" onClick={() => setDeleteConfirm(food.id)}>🗑️</button>
                    </div>
                  </div>

                  {deleteConfirm === food.id && (
                    <div className="af-del-confirm">
                      <p>Delete <strong>{food.name}</strong>?</p>
                      <div className="af-del-btns">
                        <button className="af-del-yes" onClick={() => confirmDelete(food.id)}>Delete</button>
                        <button className="af-del-no" onClick={() => setDeleteConfirm(null)}>Cancel</button>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default AdminFoods;
