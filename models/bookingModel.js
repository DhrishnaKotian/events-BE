let { MongoClient, ObjectId } = require("mongodb");
const bookingController = require("../controllers/bookingController");

let url = process.env.MONGO_URL;
let addBooking = (obj, res) => {

    let client = new MongoClient(url);
    client.connect();

    let db = client.db("mern");
    let collect = db.collection("events");

    collect.insertOne(obj)
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

let getAllBooking = ( res ) =>
{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("mern");
    let collect = db.collection("events");

    collect.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

let updateBooking = (id, obj, res) =>
{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("mern");
    let collect = db.collection("events");

    collect.updateOne( {_id: new ObjectId(id)}, {$set: obj} )
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

let deleteBooking = (id, res) =>
{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("mern");
    let collect = db.collection("events");

    collect.deleteOne( {_id: new ObjectId(id)} )
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}


module.exports = {addBooking, getAllBooking, updateBooking, deleteBooking};
