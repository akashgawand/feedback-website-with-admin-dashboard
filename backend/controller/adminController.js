import pool from "../config/db.js";


export const getUserFeedback = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT feedback.id, feedback.user_id, feedback.content,
             feedback.created_at, users.username
      FROM feedback
      JOIN users ON feedback.user_id = users.id
      ORDER BY feedback.created_at DESC
    `);

    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error("Error fetching feedback:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching feedback",
    });
  }
};

export const deleteUserFeedback = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM feedback WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Feedback not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Feedback deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting feedback:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting feedback",
      error: error.message,
    });
  }
};


export const updateUserFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: "Content is required",
      });
    }

    const result = await pool.query(
      "UPDATE feedback SET content=$1, updated_at=CURRENT_TIMESTAMP WHERE id=$2 RETURNING *",
      [content, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Feedback not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Feedback updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error updating feedback:", error);
    res.status(500).json({
      success: false,
      message: "Error updating feedback",
      error: error.message,
    });
  }
};

// Admin-only: promote an existing user to admin
export const promoteUserToAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const userResult = await pool.query("SELECT id, role, username, email FROM users WHERE id=$1", [id]);
    if (userResult.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const current = userResult.rows[0];
    if (current.role === 'admin') {
      return res.status(200).json({ success: true, message: 'User already an admin', data: current });
    }

    const updated = await pool.query("UPDATE users SET role='admin' WHERE id=$1 RETURNING id, username, email, role", [id]);
    res.status(200).json({ success: true, message: 'User promoted to admin', data: updated.rows[0] });
  } catch (error) {
    console.error('Error promoting user to admin:', error);
    res.status(500).json({ success: false, message: 'Error promoting user', error: error.message });
  }
};
