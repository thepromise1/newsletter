/* ============================================================
    MODULE 1: VALIDATION LOGIC
============================================================ */
const PasswordValidator = (() => {
  return {
    checkCriteria: (pw) => ({
      length: pw.length >= 8,
      upper: /[A-Z]/.test(pw),
      lower: /[a-z]/.test(pw),
      number: /[0-9]/.test(pw),
      symbol: /[^A-Za-z0-9]/.test(pw)
    }),
    calcScore: (c) => {
      // Length is a gate - if it's too short, score is 0
      if (!c.length) return 0;
      // Count other true criteria
      return [c.upper, c.lower, c.number, c.symbol].filter(Boolean).length;
    },
    getStrength: (score) => {
      const levels = [
        { level: 'Too Short', color: '#dc3545' },
        { level: 'Weak', color: '#dc3545' },
        { level: 'Fair', color: '#fd7e14' },
        { level: 'Good', color: '#20c997' },
        { level: 'Strong', color: '#198754' }
      ];
      return levels[score] || levels[0];
    }
  };
})();

/* ============================================================
    MODULE 2: UI HANDLING
============================================================ */
const PasswordUI = (() => {
  // DOM Cache
  const input = document.getElementById('passwordInput');
  const label = document.getElementById('strengthLabel');
  const hint = document.getElementById('criteriaHint');
  const modal = document.getElementById('successModal');
  const toggleIcon = document.getElementById('toggleIcon');
  const modalMessage = document.getElementById('modalMessage');
  const segments = [
    document.getElementById('seg1'), 
    document.getElementById('seg2'), 
    document.getElementById('seg3'), 
    document.getElementById('seg4')
  ];
  
  const criteriaElements = {
    length: document.getElementById('c-length'),
    upper: document.getElementById('c-upper'),
    lower: document.getElementById('c-lower'),
    number: document.getElementById('c-number'),
    symbol: document.getElementById('c-symbol')
  };

  function updateUI() {
    const pw = input.value;
    const c = PasswordValidator.checkCriteria(pw);
    const score = PasswordValidator.calcScore(c);
    const strength = PasswordValidator.getStrength(score);
    const metCount = [c.upper, c.lower, c.number, c.symbol].filter(Boolean).length;

    // Update Labels
    label.textContent = pw.length === 0 ? 'Enter a password' : strength.level;
    label.style.color = pw.length === 0 ? '' : strength.color;
    hint.textContent = `${metCount} / 4 criteria met`;

    // Update Segments color
    const classes = ['seg-weak', 'seg-weak', 'seg-fair', 'seg-good', 'seg-strong'];
    segments.forEach((seg, i) => {
      seg.className = 'strength-segment'; // Reset
      if (i < score) {
        seg.classList.add(classes[score]);
      }
    });

    // Update Checklist Icons and Colors
    Object.keys(c).forEach(key => {
      const li = criteriaElements[key];
      const icon = li.querySelector('.check-icon');
      if (c[key]) {
        li.classList.add('met');
        icon.className = 'bx bx-check-circle check-icon';
      } else {
        li.classList.remove('met');
        icon.className = 'bx bx-circle check-icon';
      }
    });
  }

  function toggleVisibility() {
    const isPw = input.type === 'password';
    input.type = isPw ? 'text' : 'password';
    toggleIcon.className = isPw ? 'bx bx-show' : 'bx bx-hide';
  }

  function handleSubmit() {
    const c = PasswordValidator.checkCriteria(input.value);
    const score = PasswordValidator.calcScore(c);
    
    // Only accept if strength is "Strong" (Score 4)
    if (score < 4) {
      alert("Security Error: Please meet all requirements to create a 'Strong' password.");
      input.focus();
      return;
    }

    modalMessage.textContent = "Your password meets all security standards and has been successfully updated.";
    modal.classList.add('active');
  }

  function init() {
    input.addEventListener('input', updateUI);
    document.getElementById('toggleBtn').addEventListener('click', toggleVisibility);
    document.getElementById('submitBtn').addEventListener('click', handleSubmit);
    document.getElementById('closeModal').addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  return { init };
})();

// Initialize on Load
document.addEventListener('DOMContentLoaded', PasswordUI.init);