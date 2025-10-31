import pool from "../config/db.js";


export const getFeedback = async (req, res) => {
  try {
    const userId = req.userId;
    const result = await pool.query(
      "select * from feedback where user_id=$1 ORDER BY created_at DESC",
      [userId]
    );
    
    res.status(200).json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error("Error fetching feedback:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching feedback"
    });
  }
};


export const createFeedback = async (req, res) => {
  try {
    const { content } = req.body;
    const userId = req.userId;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: "Content is required"
      });
    }

    const result = await pool.query(
      "insert into feedback (user_id, content) values ($1, $2) RETURNING *",
      [userId, content]
    );

    res.status(201).json({
      success: true,
      message: "Feedback created successfully",
      data: result.rows[0]
    });
  } catch (error) {
    console.error("Error creating feedback:", error);
    res.status(500).json({
      success: false,
      message: "Error creating feedback"    });
  }
};


export const updateFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.userId;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: "Content is required"
      });
    }
    const checkResult = await pool.query(
      "select * from feedback WHERE id=$1 AND user_id=$2",
      [id, userId]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Feedback not found or unauthorized"
      });
    }

    const result = await pool.query(
      "UPDATE feedback SET content=$1, updated_at=CURRENT_TIMESTAMP WHERE id=$2 AND user_id=$3 RETURNING *",
      [content, id, userId]
    );

    res.status(200).json({
      success: true,
      message: "Feedback updated successfully",
      data: result.rows[0]
    });
  } catch (error) {
    console.error("Error updating feedback:", error);
    res.status(500).json({
      success: false,
      message: "Error updating feedback",
      error: error.message
    });
  }
};

