import React, { useState } from 'react';
import { YearBracketState } from '../types';
import { buildShareUrl, parseShareUrlFromLocation, SharedProfilePayload } from '../utils/shareUrl';
import { Check, Copy, Link2, Share2, Users, X } from 'lucide-react';

interface ShareModalProps {
  nick: string;
  onChangeNick: (n: string) => void;
  platformId: string;
  brackets: Record<number, YearBracketState>;
  onImportFriendForComparison: (friend: SharedProfilePayload) => void;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  nick,
  onChangeNick,
  platformId,
  brackets,
  onImportFriendForComparison,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [friendUrlInput, setFriendUrlInput] = useState('');
  const [importError, setImportError] = useState('');

  const shareUrl = buildShareUrl(nick, platformId, brackets);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCompareSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const u = new URL(friendUrlInput.trim());
      const parsed = parseShareUrlFromLocation(u.search);
      if (!parsed) {
        setImportError('Ten link nie zawiera poprawnych danych GOTY Vault.');
        return;
      }
      onImportFriendForComparison(parsed);
      onClose();
    } catch {
      setImportError('Wklej pełny adres URL otrzymany od znajomego.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="liquid-glass rounded-3xl w-full max-w-xl p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold flex items-center gap-2">
            <Share2 className="w-6 h-6 text-cyan-400" />
            Udostępnij swoje GOTY przez Link URL
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Twój podpis / Nick w linku
            </label>
            <input
              type="text"
              value={nick}
              onChange={(e) => onChangeNick(e.target.value)}
              maxLength={32}
              placeholder="Np. Michał"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Twój unikalny link (zawiera okładki i wszystkie Twoje wybory 1990–2025)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-xs text-cyan-200 font-mono"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 shrink-0"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Skopiowano' : 'Kopiuj URL'}
              </button>
            </div>
          </div>
        </div>

        {/* Wklejenie linku znajomego do obliczenia Taste Match % */}
        <form onSubmit={handleCompareSubmit} className="pt-5 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-purple-200">
            <Users className="w-4 h-4" />
            Masz link od znajomego? Wklej go i sprawdź Wasz Taste Match %
          </div>
          <div className="flex gap-2">
            <input
              type="url"
              value={friendUrlInput}
              onChange={(e) => {
                setFriendUrlInput(e.target.value);
                setImportError('');
              }}
              placeholder="https://twoja-domena.pages.dev/?goty=..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-xs text-white"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Link2 className="w-4 h-4" /> Porównaj
            </button>
          </div>
          {importError && <p className="text-xs text-rose-400">{importError}</p>}
        </form>
      </div>
    </div>
  );
};
