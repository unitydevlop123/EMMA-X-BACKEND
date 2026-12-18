import React from 'react';
import { X, BookOpen } from 'lucide-react';

interface AdminSettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const GUIDE_ITEMS = [
  {
    name: 'All Vehicles',
    desc: 'Add new cars, edit daily rates, specs, descriptions, photos, or walkaround videos, and switch cars between Available and Dispatched.',
  },
  {
    name: 'Bookings & Sales',
    desc: 'See incoming customer bookings live, check applied promo codes, update booking status, and assign a chauffeur (name, phone, photo, plate number).',
  },
  {
    name: 'Booking Calendar',
    desc: 'View a monthly calendar of booked dates so you can avoid double-booking any vehicle.',
  },
  {
    name: 'Frontend Video',
    desc: 'Upload or swap homepage showcase videos, update video titles/badges, or hide/show them.',
  },
  {
    name: 'Promo Cards',
    desc: 'Edit homepage promotional banners, discount badges, buttons, and photos, or pause them with Active / Inactive.',
  },
  {
    name: 'Services',
    desc: 'Manage the service cards shown on the customer website (edit details, upload images, or toggle Active / Inactive).',
  },
  {
    name: 'Subscription Plans',
    desc: 'Edit monthly VIP lease plans, prices, perks, Popular star highlight, and Active / Inactive status.',
  },
  {
    name: 'Manage Users',
    desc: 'View registered VIP customers, their tiers/points, and active subscriptions.',
  },
  {
    name: 'Promo Codes',
    desc: 'Create checkout discount codes (% off or ₦ fixed off), set expiry dates & minimum order amounts, or toggle Active / Inactive.',
  },
  {
    name: 'Guest Reviews',
    desc: 'Add, edit, hide/show (Active / Inactive), or delete customer reviews and ratings displayed on the site.',
  },
  {
    name: 'Fleet Alerts Ticker',
    desc: 'Post live scrolling alerts at the top of the website with a moving preview. Up to 2 alerts can be Active Live at once (Advisory, Notice, or Urgent); others stay saved as Inactive Drafts.',
  },
  {
    name: 'Fleet Editor',
    desc: 'Central video vault for managing vehicle walkaround and fleet showcase videos.',
  },
];

export const AdminSettingsDrawer: React.FC<AdminSettingsDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-[410px] rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0d5dd7] text-white px-4 py-3.5 flex items-center justify-between shrink-0">
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold tracking-tight flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
              <span>How to Use Backend</span>
            </h2>
            <p className="text-[11px] text-blue-100 truncate mt-0.5">
              Quick guide for Emma X Logistics Admin
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 overflow-y-auto space-y-3">
          <div className="bg-blue-50 border border-blue-200/80 rounded-xl p-3 text-[11px] text-slate-700 leading-relaxed">
            <strong className="text-[#0d5dd7] block mb-0.5">
              Live Auto-Sync
            </strong>
            Every save or Active/Inactive switch here updates{' '}
            <strong>www.emmaxlogistics.com.ng</strong> automatically in real
            time. Use <strong>Inactive</strong> whenever you want to pause an
            item instead of deleting it.
          </div>

          <div className="space-y-2">
            {GUIDE_ITEMS.map((item) => (
              <div
                key={item.name}
                className="border border-slate-200/80 rounded-xl p-3 bg-white"
              >
                <h4 className="text-xs font-extrabold text-slate-900">
                  {item.name}
                </h4>
                <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
