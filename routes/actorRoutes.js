const express = require('express');
const Actor = require('../models/Actor');
const { createActorValidator } = require('../validators/actorValidator');
const { validateRequest } = require('../utils/validateRequest');
require('dotenv').config();



const router = express.Router();

// Lấy tất cả diễn viên
router.get('/', async (req, res) => {
    try {
        const actors = await Actor.findAll();
        res.json(actors);
        res.status(200);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });   
    }
});

// Lấy diễn viên theo id
router.get('/:id',async (req, res) => {
    try {
        const actor = await Actor.findByPk(req.params.id);
        if (actor) {
            res.json(actor);
            res.status(200);
        } else {
            res.status(404).json({ error: 'Actor not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Tạo mới diễn viên
router.post('/',createActorValidator,validateRequest, async (req, res) => {
    try {
        const newActor = await Actor.create(req.body);
        res.status(201).json(newActor);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Cập nhật diễn viên
router.put('/:id', createActorValidator, validateRequest, async (req, res) => {
    try {
        const [updated] = await Actor.update(req.body, {
            where: { actor_id: req.params.id }
        });
        if (updated) {
            const updatedActor = await Actor.findByPk(req.params.id);
            res.status(200).json(updatedActor);
        } else {
            res.status(404).json({ error: 'Actor not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Xóa diễn viên
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Actor.destroy({
            where: { actor_id: req.params.id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Actor not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
module.exports = router;