import pool from "../config/db.js";
export async function getAllPosts(context) {
    try {
        const [rows] = await pool.query('SELECT * FROM posts');
        return context.json(rows, 200);
    }
    catch (error) {
        console.log(error);
        return context.json({ message: 'Internal server error' }, 500);
    }
}
export async function getPostById(context) {
    try {
        const id = context.req.param('id');
        const [rows] = await pool.query('SELECT * FROM posts WHERE post_id = ?', [id]);
        const data = rows[0];
        if (data) {
            return context.json(data, 200);
        }
        return context.json(null, 200);
    }
    catch (error) {
        console.log(error);
        return context.json({ message: 'Internal server error' }, 500);
    }
}
export async function createPost(context) {
    try {
        const body = await context.req.json();
        const [result] = await pool.query('INSERT INTO posts (title, description, status) VALUES (?,?,?)', [body.title, body.description, body.status]);
        if (result) {
            const id = result.insertId;
            const [data] = await pool.query('SELECT * FROM posts WHERE post_id = ?', [id]);
            const post = data[0];
            return context.json(post, 201);
        }
        return context.json({ message: "Failed to create post" }, 400);
    }
    catch (error) {
        console.log(error);
        return context.json({ message: 'Internal server error' }, 500);
    }
}
