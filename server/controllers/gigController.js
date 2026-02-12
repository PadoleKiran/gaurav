import createError from "../utils/createError.js"
import Gig from "../models/gigModels.js"

export const createGig = async (req, res, next) => {
    // request comes from jwt middleware and it adds the userId and isSeller to the req object
    if (!req.isSeller) return next(createError(403, "Only sellers can create gigs"));
    const newGig = new Gig({
        userId: req.userId,
        ...req.body
    })

    try {
        const savedGig = await newGig.save();
        res.status(201).send(savedGig);
    } catch (err) {
        next(err);
    }
}

export const deleteGig = async (req, res, next) => {

    try {
        const gig = await Gig.findById(req.params.id);
        if (!gig) return next(createError(404, "Gig not found"));
        if (gig.userId !== req.userId) return next(createError(403, "You can delete only your gig"));
        await Gig.findByIdAndDelete(req.params.id);
        res.status(200).send("Gig has been deleted");
    } catch (err) {
        next(err);
    }

}


export const getGig = async (req, res, next) => {

    try {
        const gig = await Gig.findById(req.params.id);
        if (!gig) return next(createError(404, "Gig not found"));
        res.status(200).send(gig);
    } catch (err) {
        next(err);
    }

}

export const getGigs = async (req, res, next) => {

    // const q = req.query;


    // const filters = {
    //     cat: "ai game",
    //     price: {$gt: 50},
    //     title: {$regex: ".*g.*", $options: "i"}
    // }

    const q = req.query;

    const filters = {
        ...(q.userId && { userId: q.userId }),
        ...(q.cat && { cat: q.cat }),
        ...((q.min || q.min) && {
            price: {
                ...(q.min && { $gt: q.min }),
                ...(q.max && { $lt: q.max })
            }
        }),
        ...(q.search && { title: { $regex: q.search, $options: "i" } })

        // cat: q.cat,
        // price: {$gt: 100},
        // title: {$regex: ".*g.*", $options: "i"}
    }


    // const filters = {
    //     ...(q.userId && {userId: q.userId}),
    //     ...(q.cat && {cat: q.cat}),
    //     ...(q.min && {price: {$gt: q.min}}),
    //     ...(q.max && {price: {$lt: q.max}}),
    //     ...(q.search && {title: {$regex: q.search, $options: "i"}})
    // }


    // try {
    //     const gigs = await Gig.find(filters);
    //     res.status(200).send(gigs);
    // } catch (err) {
    //     next(err);
    // }

    // allowing only valid sort fields
    const allowedSortFields = ["price", "createdAt", "rating"];
    const sortField = allowedSortFields.includes(q.sort) ? q.sort : "createdAt";

    try {
        const gigs = await Gig.find(filters).sort({ [sortField]: -1 });
        res.status(200).send(gigs);
    } catch (err) {
        next(err);
    }

}



