/**
 * Lightweight client-side validation helpers. These mirror (but do not
 * replace) the backend's Requests/* validation — client-side checks are for
 * fast feedback only; the backend is the source of truth.
 */
export const validators = {
  isRequired(value) {
    return value !== undefined && value !== null && String(value).trim().length > 0;
  },
  isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value ?? '');
  },
  minLength(value, min) {
    return (value ?? '').length >= min;
  },
  passwordsMatch(password, confirmation) {
    return password === confirmation;
  },
};

/**
 * Runs a set of {field: [validatorFns]} rules against a values object and
 * returns an {field: errorMessage} map. Shared shape used by every form
 * across auth/profile/settings.
 */
export function validateForm(values, rules) {
  const errors = {};
  Object.entries(rules).forEach(([field, checks]) => {
    for (const check of checks) {
      const result = check(values[field], values);
      if (result !== true) {
        errors[field] = result;
        break;
      }
    }
  });
  return errors;
}
