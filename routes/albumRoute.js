import express from "express";
import Album from "../models/Album.js";
import {faker} from "@faker-js/faker";

const routes = express.Router();

//all albums
routes.get('/', async (req, res) => {
    try {
        // Select all albums from the database
        const albums = await Album.find({});

        // Retourneer de albums
        res.status(200).json({
            items: albums,
            _links: {
                self:{
                    href: `${req.protocol}://${req.get('host')}/albums/`
                }
            },
            pagination: {}
        });
    } catch (e) {
        console.log(e.message);
        res.status(500).json({ error: 'something went wrong' });
    }
});


//details
routes.get('/:id', async (req, res) => {
    try{
        const id = req.params.id;
        // Select one album from database where id=x
        const album = await Album.findById(id);

        if(!album){
            return res.sendStatus(404);
        }
        // Show albums in JSON
        res.status(200).json(album);

    } catch (e) {
        console.log(e.message);
        res.status(500).json({error:'something went wrong'})
    }
})



//create
routes.post('/', async (req, res) => {
    try {
        if (!req.body.name || !req.body.artist || !req.body.genre || !req.body.length || !req.body.date || !req.body.image) {
            return res.status(400).send({message: 'Fill in all fields'})
            }

            const newAlbum = {
                name: req.body.name,
                artist: req.body.artist,
                genre: req.body.genre,
                length: req.body.length,
                date: req.body.date,
                image: req.body.image
            }

        const album = await Album.create(newAlbum);

        res.status(201).send(album);
    } catch (e) {
        console.log(e.message);
        res.status(500).json({error:'something went wrong'})
    }
})

//update
routes.put('/:id', async (req, res) => {
    try {
        // Select one album from database where id=x

        if (!req.body.name || !req.body.artist || !req.body.genre || !req.body.length || !req.body.date || !req.body.image) {
            return res.status(400).send({message: 'Fill in all fields'})
        }

        const result = await Album.findByIdAndUpdate(req.params.id, req.body);

        if(!result){
            return res.status(404).json({message: 'Album not found'});
        }

        return res.status(200).send({message: 'Album updated successfully'});
    } catch (e) {
        console.log(e.message);
        res.status(500).json({error:'something went wrong'})
    }
})

//delete
routes.delete('/:id', async (req, res) => {
    try{
        const result = await Album.findByIdAndDelete(req.params.id)

        if(!result){
            return res.status(404).json({message: 'Album not found'});
        }

        return res.status(204).send({message: 'Album deleted successfully'});

    } catch (e) {
        console.log(e.message);
        res.status(500).json({error:'something went wrong'})
    }
})

//seeder
routes.post('/seed', async (req, res) => {
    await Album.deleteMany({});

    for (let i = 0; i < 10; i++) {
        const album = new Album;
        album.name = faker.music.songName();
        album.artist = faker.person.firstName();
        album.genre = faker.music.genre();
        album.length = faker.number.int({min: 7, max: 30});
        album.date = faker.date.past();
        album.image = faker.image.url();
        await album.save();
    }
    res.status(201).send();
})

// OPTIONS: showing supported methods
routes.options("/", (req, res) => {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.send();
});

routes.options("/:id", (req, res) => {
    res.setHeader("Allow", "GET, PUT, PATCH, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Methods", "GET, PUT, PATCH, DELETE, OPTIONS");
    res.send();
});

export default routes;