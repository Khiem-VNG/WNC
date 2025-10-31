const express = require('express');
const Film = require('../models/Film');
const { validateRequest } = require('../utils/validateRequest');
const { createFilmValidator } = require('../validators/filmValidator');
const logger  = require('../middleware/logger/logger');
const verifyApikey = require('../middleware/verification');
console.log('Logger type:', typeof logger);
console.log('Logger methods:', Object.keys(logger));

const router = express.Router();

// Lấy tất cả phim
router.get('/',verifyApikey, async (req, res) => {
    try {
        const films = await Film.findAll();
        logger.info('Fetched all films');
        res.status(200).json(films);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Lấy phim theo id
router.get('/:id',verifyApikey, async (req, res) => {
    try {
        const film = await Film.findByPk(req.params.id);
        if (film) {
            logger.info(`Fetched film with id: ${req.params.id}`);
            res.status(200).json(film);
        } else {
            res.status(404).json({ error: 'Film not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Tạo mới phim
router.post('/',verifyApikey,createFilmValidator,validateRequest , async (req, res) => {
    try {
        const newFilm = await Film.create(req.body);
        console.log(req.body);
        logger.info(`Created new film`);
        res.status(201).json(newFilm);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Cập nhật phim
router.put('/:id',verifyApikey,createFilmValidator, validateRequest, async (req, res) => {
    try {
        const [updated] = await Film.update(req.body, {
            where: { id: req.params.id }
        });
        if (updated) {
            const updatedFilm = await Film.findByPk(req.params.id);
            logger.info(`Updated film with id: ${req.params.id}`);
            res.status(200).json(updatedFilm);
        } else {
            res.status(404).json({ error: 'Film not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Xoá phim
router.delete('/:id',verifyApikey, async (req, res) => {
    try {
        const deleted = await Film.destroy({
            where: { id: req.params.id }
        });
        if (deleted) {
            logger.info(`Deleted film with id: ${req.params.id}`);
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Film not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;    
