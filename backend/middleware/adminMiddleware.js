import pool from "../config/db.js"

export const checkAdmin =async(req,res,next)=>{
    try{
        const userId=req.userId;
    
        const isAdminResult=await pool.query("select role from users where id=$1",[userId]);
        if(isAdminResult.rows.length===0){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }
        if(isAdminResult.rows[0].role!=='admin'){
            return res.status(403).json({
                success:false,
                message:"only admin can access."
            });
        }
        next();
    }catch(error){
        console.error("Error checking admin role:",error);
        res.status(500).json({
            success:false,
            message:"Error checking admin role"
        });
    }
}

