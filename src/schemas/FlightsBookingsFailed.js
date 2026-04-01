/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');
const tokens = require('../tokens');

mongoose.createConnection(config.mongoDBConnection);
const Schema = mongoose.Schema;

// --- Begin: Flights Bookings Failed Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  bookingId: {type: String, required: true},

  bUser: {type: String, required: false}, // CustsUsers._id
  buName: {type: String, required: false},
  buContact: {type: String, required: false},
  buEmail: {type: String, required: false},

  accessKey: {type: Object, required: false},

  gdsProvider: {type: String, required: false}, // Amadeus, Galileo, Sabre, Worldspan
  consolidator: {type: String, required: false}, // Mondee, Downtown, Mystifly
  productId: {type: [String], required: false},
  cabinClass: {type: String, required: true}, // ECONOMY, PREMIUM_ECONOMY, BUSINESS, FIRST
  fIdentifier: {type: String, required: true}, // Fare Identifier: PUBLISHED, SPECIAL_RETURN, etc...
  paxInfo: {
    adult: {type: String, required: true},
    child: {type: String, required: true},
    infant: {type: String, required: true},
    infantOnSeat: {type: String, required: true},
  }, // {adult: "1", child: "1", infant: "0", infantOnSeat: "0"}
  tInfo: [{ // Travellers Info
    _id: {type: String, default: uuidv4()},
    pType: {type: String, required: true}, // Pax Type: "Adult", "Child", "Infant", "Infant On Seat"
    title: {type: String, required: true}, // "Mr",
    fName: {type: String, required: true},
    lName: {type: String, required: true},
    pNum: {type: String, required: false}, // Passport Number,
    piDt: {type: String, required: false}, // Passport Issued Date,
    peDt: {type: String, required: false}, // Passport Expire Date,
    nationality: {type: String, required: false}, // Nationality
    dob: {type: String, required: false}, // Date Of Birth
    tStatus: {type: String, required: true} // Traveller Status: Booked, Confirmed, Seat Allotted, Hold, Cancelled
  }],

  cardDetails: {type: String, set: value => tokens.encrypt(value, config.dbCriptoEncrypt), get: value => tokens.decrypt(value, config.dbCriptoEncrypt), required: false},
  billingDetails: {type: String, set: value => tokens.encrypt(value, config.dbCriptoEncrypt), get: value => tokens.decrypt(value, config.dbCriptoEncrypt), required: false},

  bInfo: [{ // Baggage Info
    _id: {type: String, default: uuidv4()},
    flightSeg: {type: String, required: false}, // Flight Segment,
    passenger: {type: String, required: false}, // 
    request: {type: String, required: false},
    note: {type: String, required: false},
    clsdtr: {type: String, required: false},
    amt: {type: String, required: false},
    currency: {type: String, required: false},
    sObj: {type: Object, required: false},
  }],

  mInfo: [{ // Meal Info
    _id: {type: String, default: uuidv4()},
    flightSeg: {type: String, required: false}, // Flight Segment,
    passenger: {type: String, required: false}, // 
    request: {type: String, required: false},
    note: {type: String, required: false},
    clsdtr: {type: String, required: false},
    amt: {type: String, required: false},
    currency: {type: String, required: false},
    sObj: {type: Object, required: false},
  }],

  spInfo: [{ // Special Request Info
    _id: {type: String, default: uuidv4()},
    flightSeg: {type: String, required: false}, // Flight Segment,
    passenger: {type: String, required: false}, // 
    request: {type: String, required: false},
    note: {type: String, required: false} 
  }],

  seatInfo: [{ // Seat Info
    _id: {type: String, required: false},
    paxCount: {type: String, required: false}, 
    subTotalAmnt: {type: Number, required: false},
    selectedSeatsNames: {type: String, required: false},
    seatAssignmentFee: {type: Number, required: false},
    origin: {type: String, required: false},
    destination: {type: String, required: false},
    flightNum: {type: String, required: false},
    airline: {type: String, required: false},
    selectedSeats: {type: [String], required: false}
  }],

  currency: {type: String, required: false},
  cCountry: {type: String, required: false},
  cSymbol: {type: String, required: false}, // Currency Symbol
  route: {type: String, required: true}, // Route: Domestic, International
  routeType: {type: String, required: true}, // Route Type: One Way, Return, Multi City(2 to 6)
  routeInfos: [{
    _id: {type: String, default: uuidv4()},
    name: {type: String, required: true},
    code: {type: String, required: true},
    isLcc: {type: Boolean, required: true},
    fNum: {type: String, required: true}, // Flight Number
    eType: {type: String, required: false}, // Equipment Type

    seats: {type: String, required: false}, // 31C, 31D
    oB: {
      name: {type: String, required: false},
      code: {type: String, required: false},
      isLcc: {type: Boolean, required: false}
    }, //Operated By

    gdsProvider: {type: String, required: false}, // Amadeus, Galileo, Sabre, Worldspan
    pnrGenBy: {type: String, required: false}, // PNR Number Generated By: Mondee, Downtown, Mystifly, INF365, Tripjack, TBO, etc...
    pnrNum: {type: String, required: false},
    productId: {type: String, required: false},
    pnrCrtdDtStr: {type: String, required: false}, // PNR Created Date Time String - Format: YYYY-MM-DD HH:mm:ss
    pnrInfo: {type: String, required: false},

    fca: {type: String, required: true}, // From City Airport
    fcaCode: {type: String, required: true}, // From City Airport Code
    fcaCityCode: {type: String, required: true},
    fcaCity: {type: String, required: true},
    fcaCountry: {type: String, required: false},
    fcaCountryCode: {type: String, required: false},
    fcaTer: {type: String, required: false}, // From City Terminal
    tca: {type: String, required: true}, // To City Airport
    tcaCode: {type: String, required: true}, // To City Airport Code
    tcaCityCode: {type: String, required: true},
    tcaCity: {type: String, required: true},
    tcaCountry: {type: String, required: false},
    tcaCountryCode: {type: String, required: false},
    tcaTer: {type: String, required: false}, // To City Terminal

    checkin: {type: String, required: false},
    cabin: {type: String, required: false},

    tDtStr: {type: String, required: true}, // Travel Date String - Format: YYYY-MM-DD
    dDtStr: {type: String, required: true}, // Departure Date String - Format: YYYY-MM-DD HH:mm
    aDtStr: {type: String, required: true}, // Arrival Date String - Format: YYYY-MM-DD HH:mm
    anDay: {type: Boolean, required: true}, // Arrival Next Day
    stops: {type: String, required: false}, // Stops Without Changing Flight
    duration: {type: String, required: false}, // Duration in Minutes
    loTime: {type: String, required: true}, // Lay Over Time(Connecting Time) in Minutes

    // ticketInfo: {type: String, required: false},
    // ticketNum: {type: String, required: false},
    // seatNum: {type: String, required: false},
    gdsBStatus: {type: String, required: false},
    gdsTStatus: {type: String, required: false},
    ticketStatus: {type: String, required: true}, // Booked, Confirmed, Seat Allotted, Hold,
    bookingId: {type: String, required: false},
    itnry: {type: String, required: false},
    superProductId: {type: String, required: false},
    bookingStatus: {type: String, required: false}, // Success, Failed, Hold
    referenceNumber: {type: String, required: false},
    tripId: {type: String, required: false},
    productType: {type: String, required: false},
    clsdtr: {type: String, required: false},
  }],

  rFailed: {type: String, required: false},

  fareRule: {
    cancelAmt: {type: String, required: false},
    cancelInfo: {type: String, required: false},
    dtchgAmt: {type: String, required: false},
    dtchgInfo: {type: String, required: false},
  },

  fares: {type: Object, required: false},
  afterExchangePenalty: {type: String, required: false},
  afterRefundPenalty: {type: String, required: false},
  afterRefundPenalty: {type: String, required: false},
  beforeExchangePenalty: {type: String, required: false},
  beforeRefundPenalty: {type: String, required: false},

  baggage: {type: Object, required: false},

  bStatus: {type: String, required: true}, // Booking Status: Upcoming, Completed, Cancelled, Hold
  bAmt: {type: String, required: true}, // Booking Amount: 2000
  cMarkup: {type: String, required: true}, // Consolidator Markup: 1800
  caMarkup: {type: String, required: true}, // IndiFly365 Markup: 200
  bFare: {type: String, required: true}, // Base Fare: 1640
  taxes: {type: String, required: true}, // Taxes: 360 (Ex: 18%)
  tstartDate: {type: String, required: true}, // Travel StartDate
  tEndDate: {type: String, required: true}, // Travel EndDate
  pgInfo: {type: Object, required: false}, // For gds3
  fsCode: {type: String, required: false}, // FareSourceCode(gds3)

  ecName: {type: String, required: true}, // Emergency Contact Name
  eContact: {type: String, required: true}, // Emergency Contact Numbers
  eEmail: {type: String, required: true}, // Emergency Contact Emails
  postCode: {type: String, required: true}, // Airline PostCode
  isEmpPay: {type: Boolean, required: false}, 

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
}, {collection: config.collFlightsBookingsFld});

// schema.index({'$**': 'text'});

module.exports = mongoose.model(config.collFlightsBookingsFld, schema);
// --- End: Flights Bookings Failed Schema --- //
