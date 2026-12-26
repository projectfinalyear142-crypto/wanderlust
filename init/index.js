const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

main().then(() => {console.log("connection successful")})
.catch((err) => {console.log(err)});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const intiDB = async () =>{
    await Listing.deleteMany({});
    let updatedData = initData.data.map((obj) => ({...obj, owner: "6b07fd6fb24ab8a070919f0e"}));
    await Listing.insertMany(updatedData);
    console.log("data intialized");
}

intiDB();
