import { useState, useEffect, useRef } from 'react';
import { ChevronsRight } from 'lucide-react';

const DonateForm = () => {
  const [selectedAmount, setSelectedAmount] = useState('donate-amount-1');
  const [customAmount, setCustomAmount] = useState('10');
  const [showCursor, setShowCursor] = useState(false);
  const customInputRef = useRef(null);

  const amounts = [
    { id: 'donate-amount-1', value: '10', defaultChecked: true },
    { id: 'donate-amount-2', value: '20' },
    { id: 'donate-amount-3', value: '30' },
    { id: 'donate-amount-4', value: '40' },
    { id: 'donate-amount-5', value: '50' },
  ];

  useEffect(() => {
    // Update custom input when preset amount is selected
    if (selectedAmount !== 'custom-amount') {
      const selected = amounts.find(a => a.id === selectedAmount);
      if (selected) {
        setCustomAmount(selected.value);
      }
      setShowCursor(false);
    } else {
      // Show cursor when custom amount is selected and field is empty or focused
      const isEmpty = !customAmount || customAmount === '';
      const isFocused = document.activeElement === customInputRef.current;
      setShowCursor(isEmpty || isFocused);
    }
  }, [selectedAmount, customAmount]);

  useEffect(() => {
    const input = customInputRef.current;
    if (!input) return;

    const handleFocus = () => {
      if (selectedAmount === 'custom-amount') {
        setShowCursor(true);
      }
    };

    const handleBlur = () => {
      if (!customAmount || customAmount === '') {
        setShowCursor(false);
      }
    };

    input.addEventListener('focus', handleFocus);
    input.addEventListener('blur', handleBlur);

    return () => {
      input.removeEventListener('focus', handleFocus);
      input.removeEventListener('blur', handleBlur);
    };
  }, [selectedAmount, customAmount]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle donation submission
    const amount = selectedAmount === 'custom-amount' ? customAmount : 
      amounts.find(a => a.id === selectedAmount)?.value || '10';
    console.log('Donating:', amount);
  };

  return (
    <form action="#" className="ul-donate-form ul-donate-form-2" onSubmit={handleSubmit}>
      {amounts.map((amount) => (
        <div key={amount.id}>
          <input
            type="radio"
            name="donate-amount"
            id={amount.id}
            checked={selectedAmount === amount.id}
            onChange={() => setSelectedAmount(amount.id)}
            hidden
          />
          <label htmlFor={amount.id} className="ul-donate-form-label">
            ${amount.value}
          </label>
        </div>
      ))}

      <div className="custom-amount-wrapper">
        <input
          type="radio"
          name="donate-amount"
          id="custom-amount"
          checked={selectedAmount === 'custom-amount'}
          onChange={() => setSelectedAmount('custom-amount')}
        />
        <label htmlFor="donate-amount-custom" className="ul-donate-form-label">
          <div className="custom-input-wrapper">
            <input
              ref={customInputRef}
              type="number"
              name="custom-amount"
              id="donate-amount-custom"
              placeholder="Custom Amount"
              className="ul-donate-form-custom-input"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount('custom-amount');
              }}
            />
            {showCursor && selectedAmount === 'custom-amount' && (
              <span className="typing-cursor"></span>
            )}
          </div>
        </label>
      </div>

      <div>
        <button type="submit" className="ul-btn">
          <ChevronsRight />
          Donate Now
        </button>
      </div>
    </form>
  );
};

export default DonateForm;

