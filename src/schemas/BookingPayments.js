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

// --- Begin: Flight Booking Payments Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  fbId: {type: String, required: true}, // Flights Bookings/Closed: Record ID
  bookingId: {type: String, required: true}, // "BOOKING ID / Itinerary ID": INF...

  bUser: {type: String, required: false}, // User Record Id / Guest Record Id
  buId: {type: String, required: false}, // RefUID
  buName: {type: String, required: false}, // Full Name
  buContact: {type: String, required: false}, // Mobile Number: +91 9876543219
  buEmail: {type: String, required: false},
  buUIData: {type: Object, required: true}, // UI Localforage Data

  gdsProvider: {type: String, required: false}, // Amadeus, Galileo, Sabre, Worldspan
  consolidator: {type: String, required: false}, // Mondee, Downtown, Mystifly
  fareType: {type: String, required: false},
  productId: {type: [String], required: false},
  cabinClass: {type: String, required: true}, // ECONOMY, PREMIUM_ECONOMY, BUSINESS, FIRST
  currency: {type: String, required: false},
  cCountry: {type: String, required: false},
  cSymbol: {type: String, required: false},
  route: {type: String, required: true}, // Route: Domestic, International
  routeType: {type: String, required: true}, // Route Type: One Way, Return, Multi City(2 to 6)

  bAmt: {type: String, required: true}, // Booking Amount: 2000
  cMarkup: {type: String, required: true}, // Consolidator Markup: 1980
  caMarkup: {type: String, required: true}, // IndiFly365 Markup: 20
  pgMarkup: {type: String, required: false}, // Payment Gateway Markup: 60
  bpgAmt: {type: String, required: false}, // Booking Payment Gateway Amount: 2060
  bFare: {type: String, required: true}, // Base Fare: 1640(1620+20)
  taxes: {type: String, required: true}, // Taxes: 360

  pcReq: {type: Object, required: true},
  pcRes: {type: Object, required: true},

  conversationId: {type: String, required: true},
  payOrderId: {type: String, required: true},
  payUrl: {type: String, required: true},
  payStatus: {type: String, required: true}, // Payment Status: Pending, Paid

  isEmp: {type: Boolean, default: false},
  empMail: {type: String, required: false},
  empFirstName:  {type: String, required: false},
  empLastName:  {type: String, required: false},
  empCode:  {type: String, required: false},
  emMobcc:  {type: String, required: false},
  empContact:  {type: String, required: false},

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

schema.index({fbId: 1, bookingId: 1});
schema.index({cDtStr: -1, uDtStr: -1});

module.exports = mongoose.model(config.collBookingPayments, schema);
// --- End: Flight Booking Payments Schema --- //
