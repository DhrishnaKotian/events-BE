let express = require("express");
let bookingController = require("../controllers/bookingController");

let router = express.Router();

router.post("/add", bookingController.addController);
router.get("/get", bookingController.getAllBooking);
router.put("/update/:id", bookingController.updateBooking);
router.delete("/delete/:id", bookingController.deleteBooking);




module.exports = router;
