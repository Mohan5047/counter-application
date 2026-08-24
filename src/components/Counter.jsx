import React, { useState, useEffect } from 'react';
import { Plus, Minus, RotateCcw, TrendingUp, TrendingDown, MinusCircle, Hash } from 'lucide-react';

/**
 * Counter Component
 * 
 * A functional React component demonstrating the useState Hook for:
 * - Incrementing count
 * - Decrementing count
 * - Resetting count
 * - Dynamic step size selection
 * - Keyboard shortcuts
 */
export default function Counter() {
  // Primary state hook for the counter value
  const [count, setCount] = useState(0);

  // Secondary state hook for the increment/decrement step interval
  const [step, setStep] = useState(1);

  // State to trigger momentary pop animation on value changes
  const [isAnimating, setIsAnimating] = useState(false);

  // Handler functions
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + step);
    triggerAnimation();
  };

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - step);
    triggerAnimation();
  };

  const handleReset = () => {
    setCount(0);
    triggerAnimation();
  };

  const triggerAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 150);
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Don't trigger if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;

      if (event.key === 'ArrowUp' || event.key === '+') {
        event.preventDefault();
        handleIncrement();
      } else if (event.key === 'ArrowDown' || event.key === '-') {
        event.preventDefault();
        handleDecrement();
      } else if (event.key.toLowerCase() === 'r') {
        event.preventDefault();
        handleReset();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step]); // re-bind when step changes so closure captures the latest step

  // Determine status metadata based on count value
  const getStatus = () => {
    if (count > 0) {
      return {
        className: 'positive',
        label: 'Positive',
        Icon: TrendingUp,
      };
    }
    if (count < 0) {
      return {
        className: 'negative',
        label: 'Negative',
        Icon: TrendingDown,
      };
    }
    return {
      className: 'neutral',
      label: 'Zero / Reset',
      Icon: MinusCircle,
    };
  };

  const { className: statusClass, label: statusLabel, Icon: StatusIcon } = getStatus();

  const stepOptions = [1, 5, 10, 25, 100];

  return (
    <div className="counter-card">
      {/* Dynamic Status Badge */}
      <div className={`counter-status-badge ${statusClass}`}>
        <StatusIcon size={14} />
        <span>{statusLabel}</span>
      </div>

      {/* Main Counter Display */}
      <div className="counter-display-wrapper">
        <span
          className={`counter-value ${statusClass} ${isAnimating ? 'animate-pop' : ''}`}
          aria-live="polite"
          data-testid="counter-value"
        >
          {count}
        </span>
      </div>

      {/* Primary Action Buttons */}
      <div className="counter-actions">
        <button
          type="button"
          onClick={handleDecrement}
          className="btn btn-decrement"
          aria-label={`Decrement count by ${step}`}
          title="Decrease counter"
        >
          <Minus size={20} strokeWidth={2.5} />
          <span>Decrease (-{step})</span>
        </button>

        <button
          type="button"
          onClick={handleIncrement}
          className="btn btn-increment"
          aria-label={`Increment count by ${step}`}
          title="Increase counter"
        >
          <Plus size={20} strokeWidth={2.5} />
          <span>Increase (+{step})</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="btn btn-reset"
          disabled={count === 0}
          aria-label="Reset counter to 0"
          title="Reset to 0"
        >
          <RotateCcw size={18} strokeWidth={2.2} />
          <span>Reset Counter</span>
        </button>
      </div>

      {/* Step Size Selector */}
      <div className="controls-panel">
        <div className="step-control-row">
          <span className="step-label">
            <Hash size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
            Step Value:
          </span>
          <div className="step-buttons">
            {stepOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`step-pill ${step === opt ? 'active' : ''}`}
                onClick={() => setStep(opt)}
                aria-pressed={step === opt}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="shortcuts-hint">
          <span className="shortcut-item">
            <span className="kbd">↑</span> / <span className="kbd">+</span> Increment
          </span>
          <span className="shortcut-item">
            <span className="kbd">↓</span> / <span className="kbd">-</span> Decrement
          </span>
          <span className="shortcut-item">
            <span className="kbd">R</span> Reset
          </span>
        </div>
      </div>
    </div>
  );
}
