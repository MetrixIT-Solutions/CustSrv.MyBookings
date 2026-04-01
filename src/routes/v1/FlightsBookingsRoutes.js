/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const FlightsBookingsCntrlr = require('../../controllers/FlightsBookingsCntrlr');
const bb = require('../../schemas/FlightsBookings');

module.exports.controller = (app) => {

  app.get('/', FlightsBookingsCntrlr.apiServerStatus);

  app.post('/inf365/custs/flights/booked/status', FlightsBookingsCntrlr.getFlightsBookedStsData);
  app.post('/inf365/custs/flights/booking/create', FlightsBookingsCntrlr.flightBookingCreate);
  app.post('/inf365/custs/flight/booking/payment', FlightsBookingsCntrlr.infFlightBookingPayment)
  app.post('/inf365/custs/flights/booking/payment/link', FlightsBookingsCntrlr.flightBookingPaymentLink);
  app.post('/inf365/custs/flights/booking/employer/payment', FlightsBookingsCntrlr.flightBookingEmpPayment);
  app.post('/inf365/custs/flights/booking/employer/payment/status/update', FlightsBookingsCntrlr.flightBookingEmpPaymentStsUpd);
  app.post('/inf365/custs/flights/booking/list/by/bookingId', FlightsBookingsCntrlr.flightBookingListByBookingId);
  app.post('/inf365/custs/flights/booking/cancel/status', FlightsBookingsCntrlr.flightBookingCancelStatus);
  app.post('/inf365/custs/flights/booking/iteranary/data', FlightsBookingsCntrlr.postCustflightItrnryDetails);
  app.post('/inf365/custs/flights/booking/iteranary/details', FlightsBookingsCntrlr.getCustIternaryData);
  app.post('/inf365/custs/flights/booking/update', FlightsBookingsCntrlr.custFlightBookingUpdate);
  app.post('/inf365/custs/flights/iternary/data/by/bookingid', FlightsBookingsCntrlr.getCustIternaryDataByBkgId);
  app.post('/inf365/custs/flights/iternary/status/update', FlightsBookingsCntrlr.getCustIternaryStatusUpdate);
  app.post('/inf365/custs/gds/flight/bookings', FlightsBookingsCntrlr.getCustGdsFlightBookings);
  app.post('/inf365/custs/resend/booking/info', FlightsBookingsCntrlr.custResendBookingInfo);

  app.get('/inf365/custs/flight/booking/payment/:payTrxId', FlightsBookingsCntrlr.infFBPaymentStatus);
  app.post('/inf365/custs/ccavnue/update/flightbooking', FlightsBookingsCntrlr.infCCAvnUpdateFlightBooking);
};
