import FavouriteRoute from "../models/FavouriteRoute.js";

export const getFavouriteRoutes = async (req, res) => {

    const routes = await FavouriteRoute.find({
        user: req.user._id
    });

    res.json(routes);

};

export const addFavouriteRoute = async (req, res) => {

    const route = await FavouriteRoute.create({
        user: req.user._id,
        from: req.body.from,
        to: req.body.to
    });

    res.status(201).json(route);

};

export const deleteFavouriteRoute = async (req, res) => {

    await FavouriteRoute.findByIdAndDelete(req.params.id);

    res.json({
        success: true
    });

};