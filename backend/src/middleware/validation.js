const STATUSES = ['active', 'completed', 'pending'];

function validateCreateRecord(req, res, next) {
  const errors = [];
  const { name, email, category_id, status, description } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Name is required and must be a non-empty string.');
  } else if (name.trim().length > 200) {
    errors.push('Name must not exceed 200 characters.');
  }

  if (!email || typeof email !== 'string') {
    errors.push('Email is required.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Email must be a valid email address.');
  }

  if (category_id === undefined || category_id === null) {
    errors.push('Category is required.');
  } else {
    const catId = Number(category_id);
    if (!Number.isInteger(catId) || catId < 1) {
      errors.push('Category must be a valid positive integer.');
    }
  }

  if (status && !STATUSES.includes(status)) {
    errors.push('Status must be one of: ' + STATUSES.join(', ') + '.');
  }

  if (description && typeof description !== 'string') {
    errors.push('Description must be a string.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: { message: errors.join(' ') } });
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.category_id = Number(category_id);
  req.body.status = status || 'pending';
  req.body.description = description ? description.trim() : '';

  next();
}

function validateUpdateRecord(req, res, next) {
  const errors = [];
  const { name, email, category_id, status, description } = req.body;

  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim().length === 0) {
      errors.push('Name must be a non-empty string.');
    } else if (name.trim().length > 200) {
      errors.push('Name must not exceed 200 characters.');
    }
  }

  if (email !== undefined) {
    if (typeof email !== 'string') {
      errors.push('Email must be a string.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Email must be a valid email address.');
    }
  }

  if (category_id !== undefined) {
    const catId = Number(category_id);
    if (!Number.isInteger(catId) || catId < 1) {
      errors.push('Category must be a valid positive integer.');
    }
  }

  if (status !== undefined && !STATUSES.includes(status)) {
    errors.push('Status must be one of: ' + STATUSES.join(', ') + '.');
  }

  if (description !== undefined && typeof description !== 'string') {
    errors.push('Description must be a string.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: { message: errors.join(' ') } });
  }

  if (req.body.name) req.body.name = req.body.name.trim();
  if (req.body.email) req.body.email = req.body.email.trim().toLowerCase();
  if (req.body.category_id) req.body.category_id = Number(req.body.category_id);
  if (req.body.description) req.body.description = req.body.description.trim();

  next();
}

module.exports = { validateCreateRecord, validateUpdateRecord };
