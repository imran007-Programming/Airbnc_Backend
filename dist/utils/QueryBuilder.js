"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueryBuilder = void 0;
const Constants_1 = require("./Constants");
class QueryBuilder {
    constructor(modelQuery, query) {
        this.modelQuery = modelQuery;
        this.query = query;
    }
    filter() {
        const filter = { ...this.query };
        // Remove excluded fields
        for (const field of Constants_1.excludeField) {
            delete filter[field];
        }
        // Apply date filter if both checkIn and checkOut exist
        if (filter.checkIn && filter.checkOut) {
            filter.availableFrom = { $lte: new Date(filter.checkIn) };
            filter.availableTo = { $gte: new Date(filter.checkOut) };
            delete filter.checkIn;
            delete filter.checkOut;
        }
        if (filter.infants && filter.children && filter.adults) {
            const totalguest = (parseInt(filter.infants || "0") || 0) +
                (parseInt(filter.children || "0") || 0) +
                (parseInt(filter.adults || "0") || 0);
            if (totalguest > 0) {
                filter.guests = { $gte: totalguest };
            }
            delete filter.infants;
            delete filter.children;
            delete filter.adults;
        }
        // if (filter.price) {
        //   console.log(filter.price);
        // //   filter.price = { $lte: filter.price };
        //     filter.price = { $gte: filter.price };
        // }
        // Apply all filters at once
        this.modelQuery = this.modelQuery.find(filter);
        return this;
    }
    search(searchableFields) {
        const searchTerm = this.query.searchTerm || "";
        const searchSearchQuery = {
            $or: searchableFields.map((field) => ({
                [field]: { $regex: searchTerm, $options: "i" },
            })),
        };
        this.modelQuery = this.modelQuery.find(searchSearchQuery);
        return this;
    }
    paginate() {
        const page = Number(this.query.page);
        const limit = Number(this.query.limit);
        const skip = (page - 1) * limit;
        console.log(limit);
        this.modelQuery = this.modelQuery.limit(limit).skip(skip);
        return this;
    }
    // Get pagination metadata
    async GetMetaData() {
        const page = Number(this.query.page) || 1;
        const limit = Number(this.query.limit) || 10;
        const total = await this.modelQuery.model.countDocuments(this.modelQuery.getFilter());
        const totalPage = Math.ceil(total / limit);
        return { page, limit, total, totalPage };
    }
    build() {
        return this.modelQuery;
    }
}
exports.QueryBuilder = QueryBuilder;
