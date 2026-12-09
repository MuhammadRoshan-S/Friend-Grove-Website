import { useMemo, useState } from 'react';
import { MapPin, PhoneCall } from 'lucide-react';
import {
  GIFT_PRESETS,
  PIN_PREFIX_MAP,
  PIN_ZONE_MAP,
  SAMPLE_PINS,
  type GiftPreset,
} from '../config/siteConfig';

type DeliveryMode = 'pin' | 'call';

export function GiftingSandbox() {
  const [selectedGiftId, setSelectedGiftId] = useState<GiftPreset['id']>('roses');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('pin');
  const [pinCode, setPinCode] = useState('682001');

  const activeGift = useMemo(
    () => GIFT_PRESETS.find((g) => g.id === selectedGiftId) ?? GIFT_PRESETS[1],
    [selectedGiftId],
  );

  const statusInfo = useMemo(() => {
    if (deliveryMode === 'call') {
      return {
        isWarn: false,
        message: `Delivery concierge calls your recipient to confirm address & timing for ${activeGift.name} (${activeGift.price}).`,
      };
    }

    const clean = pinCode.replace(/\D/g, '').slice(0, 6);
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      return {
        isWarn: true,
        message: 'Enter a valid 6-digit Indian PIN code to check delivery availability.',
      };
    }

    const direct = PIN_PREFIX_MAP[clean.slice(0, 2)];
    const [city, state] = direct ?? PIN_ZONE_MAP[clean[0]] ?? ['Pan-India Hub', 'India'];
    return {
      isWarn: false,
      message: `Available in ${city}, ${state} (${clean}) · Same-day & scheduled delivery for ${activeGift.name}.`,
    };
  }, [activeGift, deliveryMode, pinCode]);

  return (
    <div className="lab-panel">
      <div>
        <span className="draft-kicker">ALL-INDIA GIFTING</span>
        <h3>Go beyond a birthday wish.</h3>
        <p className="lab-panel-sub">
          Select a curated gift, pick their date, and enter their PIN code — or let our delivery
          partner coordinate timing directly by phone.
        </p>
      </div>

      <div className="gift-preset-row" role="radiogroup" aria-label="Curated Gift Presets">
        {GIFT_PRESETS.map((gift) => {
          const isSelected = gift.id === selectedGiftId;
          return (
            <button
              key={gift.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`gift-card${isSelected ? ' is-selected' : ''}`}
              onClick={() => setSelectedGiftId(gift.id)}
            >
              {gift.badge && <span className="gift-badge">{gift.badge}</span>}
              <div className="gift-thumb">
                <img src={gift.img} alt={gift.name} />
              </div>
              <div className="gift-name">{gift.name}</div>
              <div className="gift-price">{gift.price}</div>
            </button>
          );
        })}
      </div>

      <div className="pin-box">
        <div className="pin-top">
          <span className="pin-kicker">CHECK DELIVERY</span>
          <div className="mode-switch" role="group" aria-label="Delivery coordination method">
            <button
              type="button"
              className={deliveryMode === 'pin' ? 'is-active' : ''}
              onClick={() => setDeliveryMode('pin')}
            >
              <MapPin size={12} strokeWidth={2.2} aria-hidden="true" />
              <span>Address &amp; PIN</span>
            </button>
            <button
              type="button"
              className={deliveryMode === 'call' ? 'is-active' : ''}
              onClick={() => setDeliveryMode('call')}
            >
              <PhoneCall size={12} strokeWidth={2.2} aria-hidden="true" />
              <span>Phone Coordination</span>
            </button>
          </div>
        </div>

        {deliveryMode === 'pin' && (
          <>
            <div className="pin-input-row">
              <input
                className="pin-input"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pinCode}
                placeholder="6-digit Indian PIN code"
                aria-label="Enter 6-digit Indian PIN code"
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              />
            </div>

            <div className="pin-presets" aria-label="Popular cities">
              {SAMPLE_PINS.map((sample) => (
                <button
                  key={sample.pin}
                  type="button"
                  className={`pin-quick-chip${pinCode === sample.pin ? ' is-active' : ''}`}
                  onClick={() => setPinCode(sample.pin)}
                >
                  {sample.city}
                </button>
              ))}
            </div>
          </>
        )}

        <div className={`pin-result${statusInfo.isWarn ? ' is-warn' : ''}`} role="status">
          {statusInfo.message}
        </div>
      </div>
    </div>
  );
}
