import mongoose from "mongoose";

const albumSchema = new mongoose.Schema({
    name: {type: String, required: true},
    artist: {type: String, required: true},
    genre: {type: String, required: true},
    length: {type: String , required: true},
    date: {type: String , required: true},
    image: {type: String , required: true},
} , {
    toJSON: {
        virtuals: true,
        versionKey: false,
        transform: (doc, ret) => {

            ret._links = {
                self: {
                    href: `${process.env.APP_URL}albums/${ret._id}`
                },
                collection: {
                    href: `${process.env.APP_URL}albums/`
                }
            }

            delete ret._id
        }
    }
})

export default mongoose.model('Album', albumSchema);