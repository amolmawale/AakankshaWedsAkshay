import React, { useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Check,
  Sliders,
  Sparkles,
  Users,
  Calendar,
} from 'lucide-react';
import {
  CelebrationEvent,
  CelebrationThemeId,
  DEFAULT_INVITATION_CONFIG,
  InvitationConfig,
} from '../types/invitation';

interface CustomizerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  config: InvitationConfig;
  onChange: (newConfig: InvitationConfig) => void;
}

const THEME_OPTIONS: { id: CelebrationThemeId; label: string }[] = [
  { id: 'mehendi', label: 'Mehendi (Green / Pink / Yellow / Orange)' },
  { id: 'haldi', label: 'Haldi (Yellow / Orange / Pink / Green)' },
  { id: 'vivah', label: 'Royal Vivah (Crimson / Sindoor & Gold)' },
  { id: 'reception', label: 'Reception (Midnight Velvet & Champagne Gold)' },
  { id: 'sangeet', label: 'Sangeet (Royal Plum & Gold)' },
  { id: 'lotus', label: 'Lotus Mahal (Rose Pink & Gold)' },
];

export const CustomizerDrawer: React.FC<CustomizerDrawerProps> = ({
  isOpen,
  onClose,
  config,
  onChange,
}) => {
  const [activeTab, setActiveTab] = useState<'sections' | 'celebrations' | 'details'>('sections');

  if (!isOpen) return null;

  const toggleSection = (key: keyof InvitationConfig) => {
    const sectionObj = config[key];
    if (typeof sectionObj === 'object' && sectionObj !== null && 'enabled' in sectionObj) {
      onChange({
        ...config,
        [key]: {
          ...sectionObj,
          enabled: !(sectionObj as { enabled: boolean }).enabled,
        },
      });
    }
  };

  const updateCelebration = (index: number, patch: Partial<CelebrationEvent>) => {
    const next = [...config.celebrations];
    next[index] = { ...next[index], ...patch };
    onChange({ ...config, celebrations: next });
  };

  const moveCelebration = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= config.celebrations.length) return;
    const next = [...config.celebrations];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onChange({ ...config, celebrations: next });
  };

  const removeCelebration = (index: number) => {
    const next = config.celebrations.filter((_, i) => i !== index);
    onChange({ ...config, celebrations: next });
  };

  const addCelebration = () => {
    const num = config.celebrations.length + 1;
    const newEvent: CelebrationEvent = {
      id: `custom-event-${Date.now()}`,
      enabled: true,
      badge: `EVENT 0${num}`,
      title: 'SANGEET SANDHYA',
      message: 'Join us for an unforgettable evening of music, dance and royal celebration.',
      date: '03 DECEMBER 2026',
      day: 'THURSDAY',
      time: '07:00 PM ONWARDS',
      isoStart: '20261203T190000',
      isoEnd: '20261203T230000',
      venueName: 'Krushnai Complex',
      venueAddress: ['Dande Plot, Behind Bonde Hospital', 'Rajapeth, Amravati'],
      hostedBy: 'Bijwe Family',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Krushnai+Complex+Amravati',
      showDirections: true,
      showCalendar: true,
      theme: 'sangeet',
    };
    onChange({ ...config, celebrations: [...config.celebrations, newEvent] });
  };

  const resetDefaults = () => {
    onChange(DEFAULT_INVITATION_CONFIG);
  };

  const sectionToggleList: { key: keyof InvitationConfig; number: string; title: string }[] = [
    { key: 'section01_opening', number: 'SECTION 01', title: 'Opening (Ganesh & Family)' },
    { key: 'section02_ganesh', number: 'SECTION 02', title: 'Ganesh Vandana' },
    { key: 'section03_bride', number: 'SECTION 03', title: 'Bride Introduction (Aakanksha)' },
    { key: 'section04_groom', number: 'SECTION 04', title: 'Groom Introduction (Akashay)' },
    { key: 'section05_couple', number: 'SECTION 05', title: 'Couple Introduction' },
    { key: 'section06_savethedate', number: 'SECTION 06', title: 'Save The Date & Countdown' },
    { key: 'section13_memories', number: 'SECTION 13', title: 'Our Memories' },
    { key: 'section14_blessings', number: 'SECTION 14', title: 'Family Blessings' },
    { key: 'section15_venue', number: 'SECTION 15', title: 'Venue / Directions & QR Code' },
    { key: 'section17_hashtag', number: 'SECTION 17', title: 'Wedding Hashtag' },
    { key: 'section18_closing', number: 'SECTION 18', title: 'Closing Note' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#1A0307] border-l-2 border-[#D4AF37] h-full flex flex-col text-[#FFF8EB] shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#D4AF37]/40 flex items-center justify-between bg-[#28040B]">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#FFE599]" />
            <div>
              <h2 className="font-cinzel font-bold text-sm tracking-[0.18em] text-[#FFE599] uppercase">
                Royal Invitation Studio
              </h2>
              <p className="text-[11px] font-sans text-[#FFF8EB]/70">
                Customize sections, functions &amp; family details
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#FFE599]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-3 border-b border-[#D4AF37]/30 bg-[#140205] text-[11px] font-cinzel tracking-wider uppercase">
          <button
            type="button"
            onClick={() => setActiveTab('sections')}
            className={`py-3 flex flex-col items-center gap-1 border-b-2 transition-colors ${
              activeTab === 'sections'
                ? 'border-[#FFE599] text-[#FFE599] bg-[#D4AF37]/10'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>ON / OFF</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('celebrations')}
            className={`py-3 flex flex-col items-center gap-1 border-b-2 transition-colors ${
              activeTab === 'celebrations'
                ? 'border-[#FFE599] text-[#FFE599] bg-[#D4AF37]/10'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Events ({config.celebrations.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('details')}
            className={`py-3 flex flex-col items-center gap-1 border-b-2 transition-colors ${
              activeTab === 'details'
                ? 'border-[#FFE599] text-[#FFE599] bg-[#D4AF37]/10'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Family/Tag</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 font-sans text-xs">
          {activeTab === 'sections' && (
            <div className="space-y-3">
              <p className="text-[#FFE599]/80 text-xs leading-relaxed">
                Every section of the royal invitation has an individual <strong>[OPTIONAL — ON/OFF]</strong> switch:
              </p>

              {sectionToggleList.map((item) => {
                const sectionData = config[item.key] as { enabled: boolean };
                const isEnabled = sectionData?.enabled ?? true;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#26040A] border border-[#D4AF37]/30"
                  >
                    <div>
                      <span className="text-[10px] font-cinzel tracking-widest text-[#F5D061] block">
                        {item.number}
                      </span>
                      <span className="font-medium text-sm text-[#FFF8EB]">{item.title}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSection(item.key)}
                      className={`px-3.5 py-1.5 rounded-full font-cinzel text-[10px] font-bold tracking-widest uppercase transition-all ${
                        isEnabled
                          ? 'bg-gold-foil text-[#1E0206] shadow'
                          : 'bg-white/10 text-white/50 border border-white/20'
                      }`}
                    >
                      {isEnabled ? 'ON' : 'OFF'}
                    </button>
                  </div>
                );
              })}

              {/* Sub-options toggles */}
              <div className="pt-3 border-t border-[#D4AF37]/30 space-y-2.5">
                <p className="font-cinzel text-[11px] tracking-widest text-[#FFE599] uppercase">
                  Optional Sub-Elements
                </p>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-black/30 cursor-pointer">
                  <span>Opening Quote Line ("Two hearts...")</span>
                  <input
                    type="checkbox"
                    checked={config.section01_opening.showShortLine}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        section01_opening: {
                          ...config.section01_opening,
                          showShortLine: e.target.checked,
                        },
                      })
                    }
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                </label>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-black/30 cursor-pointer">
                  <span>Live Save The Date Countdown</span>
                  <input
                    type="checkbox"
                    checked={config.section06_savethedate.showCountdown}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        section06_savethedate: {
                          ...config.section06_savethedate,
                          showCountdown: e.target.checked,
                        },
                      })
                    }
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                </label>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-black/30 cursor-pointer">
                  <span>Animated Memories Slideshow</span>
                  <input
                    type="checkbox"
                    checked={config.section13_memories.showSlideshow}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        section13_memories: {
                          ...config.section13_memories,
                          showSlideshow: e.target.checked,
                        },
                      })
                    }
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                </label>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-black/30 cursor-pointer">
                  <span>Google Maps QR Code (Section 15)</span>
                  <input
                    type="checkbox"
                    checked={config.section15_venue.showQrCode}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        section15_venue: {
                          ...config.section15_venue,
                          showQrCode: e.target.checked,
                        },
                      })
                    }
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'celebrations' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[#FFE599]/85">
                  Add, remove, reorder, rename or re-theme any celebration function:
                </p>
                <button
                  type="button"
                  onClick={addCelebration}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold-foil text-[#1E0206] font-cinzel font-bold text-[10px] tracking-wider uppercase shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Function
                </button>
              </div>

              {config.celebrations.map((ev, idx) => (
                <div
                  key={ev.id}
                  className="p-3.5 rounded-2xl bg-[#26040A] border border-[#D4AF37]/40 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#D4AF37]/20 pb-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={ev.enabled}
                        onChange={(e) => updateCelebration(idx, { enabled: e.target.checked })}
                        className="accent-[#D4AF37] w-4 h-4"
                        title="Toggle ON/OFF"
                      />
                      <span className="font-cinzel font-bold text-xs text-[#FFE599]">
                        {ev.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveCelebration(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 rounded hover:bg-white/10 disabled:opacity-30"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveCelebration(idx, 1)}
                        disabled={idx === config.celebrations.length - 1}
                        className="p-1 rounded hover:bg-white/10 disabled:opacity-30"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeCelebration(idx)}
                        className="p-1 rounded hover:bg-red-500/20 text-red-300"
                        title="Remove Function"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Badge</label>
                      <input
                        type="text"
                        value={ev.badge}
                        onChange={(e) => updateCelebration(idx, { badge: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Function Name</label>
                      <input
                        type="text"
                        value={ev.title}
                        onChange={(e) => updateCelebration(idx, { title: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Colour / Design Theme</label>
                    <select
                      value={ev.theme}
                      onChange={(e) =>
                        updateCelebration(idx, { theme: e.target.value as CelebrationThemeId })
                      }
                      className="w-full px-2.5 py-1.5 rounded bg-[#160205] border border-[#D4AF37]/40 text-[#FFE599]"
                    >
                      {THEME_OPTIONS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Date</label>
                      <input
                        type="text"
                        value={ev.date}
                        onChange={(e) => updateCelebration(idx, { date: e.target.value })}
                        className="w-full px-2 py-1 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Day</label>
                      <input
                        type="text"
                        value={ev.day}
                        onChange={(e) => updateCelebration(idx, { day: e.target.value })}
                        className="w-full px-2 py-1 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Time</label>
                      <input
                        type="text"
                        value={ev.time}
                        onChange={(e) => updateCelebration(idx, { time: e.target.value })}
                        className="w-full px-2 py-1 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Custom Message</label>
                    <textarea
                      rows={2}
                      value={ev.message}
                      onChange={(e) => updateCelebration(idx, { message: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Venue Name</label>
                    <input
                      type="text"
                      value={ev.venueName}
                      onChange={(e) => updateCelebration(idx, { venueName: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">
                      Venue Address (one line per row)
                    </label>
                    <textarea
                      rows={2}
                      value={ev.venueAddress.join('\n')}
                      onChange={(e) =>
                        updateCelebration(idx, { venueAddress: e.target.value.split('\n') })
                      }
                      className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#FFE599]/70 mb-0.5">Google Maps Link</label>
                    <input
                      type="text"
                      value={ev.mapUrl}
                      onChange={(e) => updateCelebration(idx, { mapUrl: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-[#D4AF37]/30 text-white"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ev.showDirections}
                        onChange={(e) =>
                          updateCelebration(idx, { showDirections: e.target.checked })
                        }
                        className="accent-[#D4AF37]"
                      />
                      <span>Directions Button</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ev.showCalendar}
                        onChange={(e) =>
                          updateCelebration(idx, { showCalendar: e.target.checked })
                        }
                        className="accent-[#D4AF37]"
                      />
                      <span>Calendar Button</span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'details' && (
            <div className="space-y-4">
              {/* Section 17 Hashtag */}
              <div className="p-3.5 rounded-2xl bg-[#26040A] border border-[#D4AF37]/35 space-y-2">
                <label className="block font-cinzel text-xs text-[#FFE599] uppercase tracking-wider">
                  Section 17 — Wedding Hashtag
                </label>
                <input
                  type="text"
                  value={config.section17_hashtag.hashtag}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      section17_hashtag: {
                        ...config.section17_hashtag,
                        hashtag: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-[#D4AF37]/40 text-[#FFE599] font-cinzel text-sm"
                />
              </div>

              {/* Section 14 Family Blessings Members */}
              <div className="p-3.5 rounded-2xl bg-[#26040A] border border-[#D4AF37]/35 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block font-cinzel text-xs text-[#FFE599] uppercase tracking-wider">
                    Section 14 — Family Names
                  </label>
                  <input
                    type="checkbox"
                    checked={config.section14_blessings.showFamilyMembers}
                    onChange={(e) =>
                      onChange({
                        ...config,
                        section14_blessings: {
                          ...config.section14_blessings,
                          showFamilyMembers: e.target.checked,
                        },
                      })
                    }
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                </div>
                <p className="text-[11px] text-[#FFE599]/70">
                  Enter one family member or couple name per line:
                </p>
                <textarea
                  rows={5}
                  value={config.section14_blessings.familyMembers.join('\n')}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      section14_blessings: {
                        ...config.section14_blessings,
                        familyMembers: e.target.value.split('\n'),
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-[#D4AF37]/40 text-white text-xs"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#D4AF37]/40 bg-[#140205] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/20 text-white/75 hover:text-white text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Default
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gold-foil text-[#1E0206] font-cinzel font-bold text-xs tracking-wider uppercase"
          >
            <Check className="w-4 h-4" /> Done
          </button>
        </div>
      </div>
    </div>
  );
};
