import { isEmail } from 'validator';

/**
 * Validate the sign up form
 *
 * @param {object} payload - the HTTP body message
 * @returns {object} The result of validation. Object contains a boolean validation result,
 *                   errors tips, and a global message for the whole form.
 */
export const validateSignUpForm = (payload) => {
    const errors = validateEmail(payload);

    if (!payload || (typeof payload.name !== 'string') || !/^[a-zA-Z]+([\-\s]?[a-zA-Z]+)*$/.test(payload.name.trim())) {
        errors.name = {
        code: 'INVALID_NAME'
        };
    }

    if (!payload || typeof payload.password !== 'string' || payload.password.trim().length < 8) {
        errors.password = {
        code: 'INVALID_PASSWORD'
        };
    }

    return errors;
}

  /**
   * Validate the login form
   *
   * @param {object} payload - the HTTP body message
   * @returns {object} The result of validation. Object contains a boolean validation result,
   *                   errors tips, and a global message for the whole form.
   */
export const validateSignInForm = (payload) => {
    const errors = validateEmail(payload);

    if (!payload || typeof payload.password !== 'string' || payload.password.trim().length === 0) {
        errors.password = {
        code: 'EMPTY_PASSWORD'
        };
    }

    return errors;
}
  
export const validateEmail = (payload) => {
    const errors = {};

    if (!payload || typeof payload.email !== 'string' || !isEmail(payload.email.trim())) {
        errors.email = {
        code: 'INVALID_EMAIL'
        };
    }

    return errors;
}