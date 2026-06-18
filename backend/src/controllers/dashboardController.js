const pool = require('../config/db');

exports.getAnalytics = async (req, res, next) => {
  try {
    // 1. Total counts per status
    const [statusCounts] = await pool.query(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending
      FROM records
    `);

    // 2. Category distribution
    const [categoryDist] = await pool.query(`
      SELECT c.name, COUNT(r.id) AS count
      FROM categories c
      LEFT JOIN records r ON r.category_id = c.id
      GROUP BY c.id, c.name
      ORDER BY count DESC
    `);

    // 3. Status distribution
    const [statusDist] = await pool.query(`
      SELECT status, COUNT(*) AS count
      FROM records
      GROUP BY status
    `);

    // 4. Monthly creation trend (last 12 months)
    const [monthlyTrend] = await pool.query(`
      SELECT
        DATE_FORMAT(created_at, '%Y-%m') AS month,
        COUNT(*) AS count
      FROM records
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
      GROUP BY DATE_FORMAT(created_at, '%Y-%m')
      ORDER BY month ASC
    `);

    res.json({
      success: true,
      data: {
        stats: statusCounts[0],
        category_distribution: categoryDist,
        status_distribution: statusDist,
        monthly_trend: monthlyTrend,
      },
    });
  } catch (err) {
    next(err);
  }
};
