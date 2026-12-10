import { useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';

const CATEGORIES = [
  'Electronics',
  'ID & Cards',
  'Keys',
  'Books & Notes',
  'Clothing & Accessories',
  'Other',
];

function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

export default function ItemForm({ type, onSubmit, onCancel }) {
  const isLost = type === 'lost';
  const [formData, setFormData] = useState({
    name: '',
    category: 'Electronics',
    location: '',
    date: getTodayDate(),
    description: '',
    contact: '',
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter an item name (at least 2 characters).';
    }
    if (!formData.location.trim() || formData.location.trim().length < 2) {
      nextErrors.location = 'Please enter the campus location.';
    }
    if (!formData.date) {
      nextErrors.date = 'Please select a date.';
    } else if (formData.date > getTodayDate()) {
      nextErrors.date = 'Date cannot be in the future.';
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      nextErrors.description = 'Please provide a brief description (at least 10 characters).';
    }
    if (!formData.contact.trim() || formData.contact.trim().length < 4) {
      nextErrors.contact = 'Please enter a valid email or phone number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      id: `item-${Date.now()}`,
      type,
      name: formData.name.trim(),
      category: formData.category,
      location: formData.location.trim(),
      date: formData.date,
      description: formData.description.trim(),
      contact: formData.contact.trim(),
      claimed: false,
      createdAt: new Date().toISOString(),
    });
  }

  return (
    <section className="mx-auto max-w-2xl">
      <button
        type="button"
        onClick={onCancel}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-6">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              isLost
                ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
            }`}
          >
            {isLost ? 'Lost Item Report' : 'Found Item Report'}
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
            {isLost ? 'Report a Lost Item' : 'Report a Found Item'}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {isLost
              ? 'Share details about what you lost so anyone who finds it can reach you.'
              : 'Help return this item to its owner by sharing where and when you found it.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700">
              Item Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder={isLost ? 'e.g., Black Sony Headphones' : 'e.g., Blue Hydro Flask'}
              className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.name
                  ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-slate-700">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="date" className="block text-sm font-medium text-slate-700">
                {isLost ? 'Date Lost' : 'Date Found'} <span className="text-rose-500">*</span>
              </label>
              <input
                id="date"
                name="date"
                type="date"
                max={getTodayDate()}
                value={formData.date}
                onChange={handleChange}
                className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.date
                    ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              {errors.date && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.date}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-slate-700">
              Campus Location <span className="text-rose-500">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Main Library 2nd Floor, Student Union"
              className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.location
                  ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
              }`}
            />
            {errors.location && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.location}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">
              Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Include color, brand, stickers, or any distinguishing details..."
              className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.description
                  ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
              }`}
            />
            {errors.description && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.description}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact" className="block text-sm font-medium text-slate-700">
              Contact Info (Email or Phone) <span className="text-rose-500">*</span>
            </label>
            <input
              id="contact"
              name="contact"
              type="text"
              value={formData.contact}
              onChange={handleChange}
              placeholder="e.g., student@campus.edu or (555) 123-4567"
              className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.contact
                  ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
              }`}
            />
            {errors.contact && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.contact}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              <CheckCircle2 className="h-4 w-4" />
              {isLost ? 'Submit Lost Report' : 'Submit Found Report'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
