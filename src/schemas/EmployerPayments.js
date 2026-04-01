/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection);
const Schema = mongoose.Schema;

// --- Begin: Flights Bookings Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  // bookingId: {type: String, required: true}, // "BOOKING ID / Itinerary ID": INF...

  bUser: {type: String, required: false}, // User Record Id / Guest Record Id
  buId: {type: String, required: false}, // 
  buName: {type: String, required: false},
  buContact: {type: String, required: false},
  buEmail: {type: String, required: false},

  empId: {type: String, required: true}, // _id
  empFName: {type: String, required: true},
  empLName: {type: String, required: true},
  empMobCc: {type: String, required: true},
  empMobNum: {type: String, required: true},
  empEmail: {type: String, required: false},

  cName: {type: String, required: true}, // Company(Employer) Name
  ccp: {type: String, required: true}, // Company(Employer) Contact Person
  cMobCc: {type: String, required: true}, // Company(Employer) Mobile Country Code
  cMobNum: {type: String, required: true}, // Company(Employer) Mobile Number
  cEmail: {type: String, required: true}, // Company(Employer)  Email

  fareInfo: {
    adult: {type: String, required: false},
    child: {type: String, required: false},
    infant: {type: String, required: false},
    infantOnSeat: {type: String, required: false},
    adultBPrc: {type: String, required: false},
    childBPrc: {type: String, required: false},
    infantBPrc: {type: String, required: false},
    infantOnSeatBPrc: {type: String, required: false},
    adultTPrc: {type: String, required: false},
    childTPrc: {type: String, required: false},
    infantTPrc: {type: String, required: false},
    infantOnSeatTPrc: {type: String, required: false},
    cClass: {type: String, required: false}
  },

  mealsInfo: {type: Array, required: false},
  bagInfo: {type: Array, required: false},
  seatsInfo: {type: Array, required: false},

  currency: {type: String, required: true}, // Booking  Amount
  bAmt: {type: String, required: true}, // Booking  Amount
  payUrl: {type: String, required: true}, // http://localhost:4226/#/employer/payment/:epId // EmployerPayments.js Record ID
  expTime: {type: String, required: true}, // in minute 5 min
  extNo: {type: String, required: false},

  payStatus: {type: String, required: true}, // Payment Status

  fbId: {type: String, required: false},
  orderId: {type: String, required: false},
  payTrxId: {type: String, required: false},
  bookingId: {type: String, required: false},
  conversationId: {type: String, required: false},
  consolidator: {type: String, required: false}, // consolidator
  fareType:{type: String, required: false},

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuType: {type: String, required: true}, // Created User Type
  cUser: {type: String, required: true, trim: true}, // Created Users._id
  cuName: {type: String, required: true}, // Created Users.pName
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDtNum: {type: Number, required: true}, // Date & Time Number
  uuType: {type: String, required: true}, // Updated User Type
  uUser: {type: String, required: true, trim: true}, // Updated Users._id
  uuName: {type: String, required: true}, // Updated Users.pName
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDtNum: {type: Number, required: true}, // Date & Time Number
});

schema.index({'$**': 'text'});

module.exports = mongoose.model(config.collEmployerPayments, schema);
// --- End: Flights Bookings Schema --- //
