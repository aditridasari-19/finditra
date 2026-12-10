import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ItemForm from './components/ItemForm';
import Navbar from './components/Navbar';
import { loadItems, saveItems } from './utils/storage';

export default function App() {
  const [items, setItems] = useState(() => loadItems());
  const [activeView, setActiveView] = useState('dashboard');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    saveItems(items);
  }, [items]);

  useEffect(() => {
    if (!notification) return undefined;
    const timer = setTimeout(() => setNotification(null), 4000);
    return () => clearTimeout(timer);
  }, [notification]);

  function handleAddItem(newItem) {
    setItems((prev) => [newItem, ...prev]);
    setActiveView('dashboard');
    setNotification({
      type: 'success',
      message: `${newItem.type === 'lost' ? 'Lost' : 'Found'} item "${newItem.name}" reported successfully.`,
    });
  }

  function handleMarkClaimed(itemId) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, claimed: true } : item
      )
    );
    const target = items.find((item) => item.id === itemId);
    setNotification({
      type: 'success',
      message: target
        ? `"${target.name}" has been marked as claimed.`
        : 'Item marked as claimed.',
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar activeView={activeView} onNavigate={setActiveView} />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {notification && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 shadow-xs"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{notification.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setNotification(null)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-emerald-600 hover:bg-emerald-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {activeView === 'dashboard' && (
          <Dashboard
            items={items}
            onMarkClaimed={handleMarkClaimed}
            onNavigate={setActiveView}
          />
        )}

        {activeView === 'report-lost' && (
          <ItemForm
            key="lost"
            type="lost"
            onSubmit={handleAddItem}
            onCancel={() => setActiveView('dashboard')}
          />
        )}

        {activeView === 'report-found' && (
          <ItemForm
            key="found"
            type="found"
            onSubmit={handleAddItem}
            onCancel={() => setActiveView('dashboard')}
          />
        )}
      </main>
    </div>
  );
}
