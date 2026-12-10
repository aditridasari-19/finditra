const STORAGE_KEY = 'trackit_campus_items_v1';

const INITIAL_SAMPLE_ITEMS = [
  {
    id: 'sample-1',
    type: 'lost',
    name: 'Blue Hydro Flask Water Bottle',
    category: 'Other',
    location: 'Science Building, Room 204',
    date: '2026-12-09',
    description: '32oz matte blue Hydro Flask with a university robotics club sticker on the side.',
    contact: 'alex.chen@campus.edu',
    claimed: false,
    createdAt: '2026-12-09T14:30:00.000Z',
  },
  {
    id: 'sample-2',
    type: 'found',
    name: 'Silver MacBook Charger (USB-C)',
    category: 'Electronics',
    location: 'Main Library, 2nd Floor Quiet Zone',
    date: '2026-12-10',
    description: 'Found a 67W Apple USB-C power adapter with braided cable near the window desks.',
    contact: 'library-desk@campus.edu',
    claimed: false,
    createdAt: '2026-12-10T09:15:00.000Z',
  },
  {
    id: 'sample-3',
    type: 'found',
    name: 'Student ID Card - Jordan Patel',
    category: 'ID & Cards',
    location: 'Student Union Cafeteria',
    date: '2026-12-08',
    description: 'Turned in at the Student Union front desk. Lanyard attached.',
    contact: 'union-desk@campus.edu',
    claimed: true,
    createdAt: '2026-12-08T16:45:00.000Z',
  },
];

export function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_ITEMS));
      return INITIAL_SAMPLE_ITEMS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}
