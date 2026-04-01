/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const CustIternaryBody = require('../schemas/CustsItineraryData');
const BookingPayments = require('../schemas/BookingPayments');
const FlightsBookings = require('../schemas/FlightsBookings');
const FlightsBookingsCanceled = require('../schemas/FlightsBookingsCanceled');
const FlightsBookingsClsd = require('../schemas/FlightsBookingsClsd');
const EmployerPayments = require('../schemas/EmployerPayments');

const SetRes = require('../SetRes');
const logger = require('../lib/logger');

const userUpcomingBkngList = (query, callback) => {
  FlightsBookings.find(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at userUpcomingBkngList:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const userCancelledBkngList = (query, callback) => {
  FlightsBookingsCanceled.find(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at userCancelledBkngList:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const userCmpltdBkngList = (query, callback) => {
  FlightsBookingsClsd.find(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at userCmpltdBkngList:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const flightBookingCreate = (createObj, callback) => {
  createObj.save().then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.saveFailed();
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at flightBookingCreate:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const employerPayment = (query, callback) => {
  EmployerPayments.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at employerPayment:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const employerPaymentUpdate = (query, updateObj,  callback) => {
  EmployerPayments.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.updateFailed({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at employerPaymentUpdate:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const flightBookingListByBookingId = (query, callback) => {
  FlightsBookings.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at flightBookingListByBookingId:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const upcomingDelete = (query, callback) => {
  FlightsBookings.findOneAndDelete(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const df = SetRes.deleteFailed();
      callback(df);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at upcomingDelete:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const userUpcomingBkngData = (query, callback) => {
  FlightsBookings.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at userUpcomingBkngList:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const getCustIternaryData = (query, callback) => {
  CustIternaryBody.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at getCustIternaryData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const custFlightBookingUpdate = (query, updateObj, callback) => {
  FlightsBookings.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const df = SetRes.updateFailed({});
      callback(df);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at custFlightBookingUpdate:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const getCustIternaryStatusUpdate = (query, updateObj,  callback) => {
  CustIternaryBody.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.updateFailed({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at getCustIternaryStatusUpdate:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const getBookingPayment = (query, callback) => {
  BookingPayments.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at getBookingPayment:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}
const updateBookingPayment = (query, updateObj, callback) => {
  BookingPayments.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at updateBookingPayment:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}
const deleteBookingPayment = (query, callback) => {
  BookingPayments.findOneAndDelete(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const df = SetRes.deleteFailed();
      callback(df);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsBookingsDao.js, at deleteBookingPayment:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

module.exports = {
  userUpcomingBkngList, userCancelledBkngList, userCmpltdBkngList, flightBookingCreate, employerPayment, employerPaymentUpdate, flightBookingListByBookingId,
  upcomingDelete, userUpcomingBkngData, getCustIternaryData, custFlightBookingUpdate, getCustIternaryStatusUpdate, getBookingPayment, updateBookingPayment, deleteBookingPayment
};
