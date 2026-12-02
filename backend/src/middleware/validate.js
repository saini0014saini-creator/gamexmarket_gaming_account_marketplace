export const validateRegister = (req, res, next) => {
  const { name, email, phone, password } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Full name must be at least 2 characters.');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Valid email address is required.');
  }
  if (!phone || String(phone).trim().length < 8) {
    errors.push('Valid Indian mobile number is required.');
  }
  if (!password || String(password).length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: errors[0], errors });
  }
  next();
};

export const validateLogin = (req, res, next) => {
  const { identifier, email, password } = req.body;
  const loginKey = identifier || email;
  if (!loginKey || !password) {
    return res.status(400).json({
      success: false,
      error: 'Email/mobile number and password are required.'
    });
  }
  next();
};

export const validateAccountPayload = (req, res, next) => {
  const { title, game, gameId, price, level } = req.body;
  const errors = [];

  if (!title || String(title).trim().length < 5) {
    errors.push('Listing title must be at least 5 characters.');
  }
  if (!game && !gameId) {
    errors.push('Game selection is required.');
  }
  const numPrice = Number(price);
  if (isNaN(numPrice) || numPrice < 99 || numPrice > 1000000) {
    errors.push('Price in INR must be between ₹99 and ₹10,00,000.');
  }
  const numLevel = Number(level);
  if (level !== undefined && (isNaN(numLevel) || numLevel < 1)) {
    errors.push('Account level / Town Hall must be a valid positive number.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: errors[0], errors });
  }
  next();
};

export const validateOrderPayload = (req, res, next) => {
  const { accountId, paymentMethod } = req.body;
  if (!accountId) {
    return res.status(400).json({ success: false, error: 'accountId is required.' });
  }
  if (!paymentMethod) {
    return res.status(400).json({ success: false, error: 'paymentMethod is required.' });
  }
  next();
};

export const validateWalletAmount = (req, res, next) => {
  const num = Number(req.body.amount);
  if (isNaN(num) || num <= 0 || num > 500000) {
    return res.status(400).json({
      success: false,
      error: 'Amount in ₹ INR must be between ₹1 and ₹5,00,000.'
    });
  }
  next();
};

export const validateSupportPayload = (req, res, next) => {
  const { name, email, phone, subject, message } = req.body;
  const errors = [];

  if (!name || String(name).trim().length < 2) errors.push('Your name is required.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Valid email is required.');
  if (!phone || String(phone).trim().length < 8) errors.push('Mobile/WhatsApp number is required.');
  if (!subject || String(subject).trim().length < 3) errors.push('Subject is required.');
  if (!message || String(message).trim().length < 10) errors.push('Message must be at least 10 characters.');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: errors[0], errors });
  }
  next();
};
