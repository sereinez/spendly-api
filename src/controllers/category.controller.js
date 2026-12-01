import { createCategory, getCategories, updateCategory, deleteCategory } from '../services/category.services.js'



async function create(req, res) {
    try {
        const { name } = req.body
        const userId = req.user.id
        const categoryName = await createCategory(userId, name)
        res.status(201).json({ status: 'success', data: categoryName })
    }
    catch (err) {
        if (err.code === '23505') {
            res.status(409).json({ status: 'error', message: 'Category already exists' })
        } else {
            res.status(500).json({ status: 'error', message: 'Category creation error' })
            console.error('Category creation error', err)
        }
    }
}


async function get(req, res) {
    try {
        const userId = req.user.id
        const list = await getCategories(userId)
        res.status(200).json({ status: 'success', data: list })
    }
    catch (err) {
        res.status(500).json({ status: 'error', message: 'Error' })
        console.error('Category list unavialable', err)
    }
}

async function update(req, res) {
    try {
        const userId = req.user.id
        const { name } = req.body
        const categoryId = req.params.id
        const updatedName = await updateCategory(userId, categoryId, name)
        if (updatedName === undefined) {
            return res.status(404).json({ status: 'error', message: 'Category unable to find' })
        } else {
            res.status(200).json({ status: 'success', data: updatedName })
        }
    }
    catch (err) {
        if (err.code === '23505') {
            res.status(409).json({ status: 'error', message: 'Category already exists' })
        } else {
            res.status(500).json({ status: 'error', message: 'Category updating error' })
            console.error('Category updating error', err)
        }
    }
}

async function deleteC(req, res) {
    try {
        const categoryId = req.params.id
        const userId = req.user.id
        const deleted= await deleteCategory(userId, categoryId)
        if (deleted === false) {
            return res.status(404).json({ status: 'error', message: `Category unable to find` })
        } else {
            res.status(200).json({ status: 'success', message: 'Category deleted.' })
        }
    }
    catch (err) {
        res.status(500).json({ status: 'error', message: 'Category unable to delete' })
        console.error('Category deleting error', err)
    }
}


export { create, get, update, deleteC }