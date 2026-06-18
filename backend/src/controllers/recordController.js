const pool = require('../config/db');

function buildRecord(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    category_id: row.category_id,
    category_name: row.category_name,
    status: row.status,
    description: row.description,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

exports.getAll = async (req, res, next) => {
  try {
    const { search, status, category_id } = req.query;
    let sql = `
      SELECT r.*, c.name AS category_name
      FROM records r
      JOIN categories c ON r.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      const s = '%' + search.trim() + '%';
      sql += ' AND (r.name LIKE ? OR CAST(r.id AS CHAR) LIKE ?)';
      params.push(s, s);
    }

    if (status) {
      sql += ' AND r.status = ?';
      params.push(status);
    }

    if (category_id) {
      sql += ' AND r.category_id = ?';
      params.push(Number(category_id));
    }

    sql += ' ORDER BY r.created_at DESC';

    const [rows] = await pool.query(sql, params);
    res.json({ success: true, data: rows.map(buildRecord) });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT r.*, c.name AS category_name
       FROM records r
       JOIN categories c ON r.category_id = c.id
       WHERE r.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: { message: 'Record not found.' } });
    }
    res.json({ success: true, data: buildRecord(rows[0]) });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { name, email, category_id, status, description } = req.body;

    // Verify category exists
    const [catRows] = await pool.query('SELECT id FROM categories WHERE id = ?', [category_id]);
    if (catRows.length === 0) {
      return res.status(400).json({ success: false, error: { message: 'Category does not exist.' } });
    }

    const [result] = await pool.query(
      'INSERT INTO records (name, email, category_id, status, description) VALUES (?, ?, ?, ?, ?)',
      [name, email, category_id, status, description]
    );

    const [rows] = await pool.query(
      `SELECT r.*, c.name AS category_name
       FROM records r
       JOIN categories c ON r.category_id = c.id
       WHERE r.id = ?`,
      [result.insertId]
    );

    res.status(201).json({ success: true, data: buildRecord(rows[0]) });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, email, category_id, status, description } = req.body;

    // Check record exists
    const [existing] = await pool.query('SELECT id FROM records WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ success: false, error: { message: 'Record not found.' } });
    }

    // If category changed, verify it exists
    if (category_id) {
      const [catRows] = await pool.query('SELECT id FROM categories WHERE id = ?', [category_id]);
      if (catRows.length === 0) {
        return res.status(400).json({ success: false, error: { message: 'Category does not exist.' } });
      }
    }

    // Build dynamic SET clause with strict allowlist to prevent SQL injection
    const ALLOWED_COLUMNS = {
      name: 'name = ?',
      email: 'email = ?',
      category_id: 'category_id = ?',
      status: 'status = ?',
      description: 'description = ?',
    };

    const setClauses = [];
    const params = [];
    const providedFields = { name, email, category_id, status, description };

    for (const [key, value] of Object.entries(providedFields)) {
      if (value !== undefined) {
        setClauses.push(ALLOWED_COLUMNS[key]);
        params.push(value);
      }
    }

    if (setClauses.length === 0) {
      return res.status(400).json({ success: false, error: { message: 'No fields to update.' } });
    }

    params.push(id);
    await pool.query('UPDATE records SET ' + setClauses.join(', ') + ' WHERE id = ?', params);

    const [rows] = await pool.query(
      `SELECT r.*, c.name AS category_name
       FROM records r
       JOIN categories c ON r.category_id = c.id
       WHERE r.id = ?`,
      [id]
    );

    res.json({ success: true, data: buildRecord(rows[0]) });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const [existing] = await pool.query('SELECT id FROM records WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ success: false, error: { message: 'Record not found.' } });
    }

    await pool.query('DELETE FROM records WHERE id = ?', [req.params.id]);
    res.json({ success: true, data: { message: 'Record deleted successfully.' } });
  } catch (err) {
    next(err);
  }
};
