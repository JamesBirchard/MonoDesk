import './QuantityStepper.css';

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  allowZero = false,
  ariaLabel = 'Quantity',
}) {
  const effectiveMin = allowZero ? 0 : min;

  const handleDecrement = () => {
    if (value > effectiveMin) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="qty-stepper" role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className="qty-btn"
        onClick={handleDecrement}
        disabled={value <= effectiveMin}
        aria-label={
          allowZero && value === 1
            ? 'Remove item from cart'
            : 'Decrease quantity'
        }
      >
        &minus;
      </button>
      <span className="qty-value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="qty-btn"
        onClick={handleIncrement}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}