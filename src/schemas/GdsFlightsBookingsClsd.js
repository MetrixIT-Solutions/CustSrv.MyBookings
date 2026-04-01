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
  bookingId: {type: String, required: true},
  bUser: {type: String, required: false}, // CustsUsers._id
  buName: {type: String, required: false},
  buContact: {type: String, required: false},
  buEmail: {type: String, required: false},
  accessKey: {type: Object, required: false},
  gdsProvider: {type: String, required: false}, // Amadeus, Galileo, Sabre, Worldspan
  consolidator: {type: String, required: false}, // gds1, gds2, gds3
  productId: {type: [String], required: false},
  cabinClass: {type: String, required: true}, // ECONOMY, PREMIUM_ECONOMY, BUSINESS, FIRST
  bStatus: {type: String, required: true}, // Booking Status: Success, Failed
  tStatus: {type: String, required: false},
  bAmt: {type: String, required: false}, // Booking Amount: 2000
  cMarkup: {type: String, required: false}, // Consolidator Markup: 1800
  caMarkup: {type: String, required: false}, // IndiFly365 Markup: 200
  bFare: {type: String, required: false}, // Base Fare: 1640
  taxes: {type: String, required: false}, // Taxes: 360 (Ex: 18%)
  tstartDate: {type: String, required: false}, // Travel StartDate
  tEndDate: {type: String, required: false}, // Travel EndDate
  reqBody: {type: Object, required: true},
  resBody: {type: Object, required: true},
  infReq: {type: Object, required: false},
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
}, {collection: config.collGdsFlightsBookingsClsd});

// schema.index({'$**': 'text'});

module.exports = mongoose.model(config.collGdsFlightsBookingsClsd, schema);
// --- End: Flights Bookings Schema --- //
