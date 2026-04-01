/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var moment = require('moment');
const { v4: uuidv4 } = require('uuid');

const APiCallSrvc = require('../services/APiCallSrvc');
const CustIternaryBody = require('../schemas/CustsItineraryData');
const EmployerPayments = require('../schemas/EmployerPayments');
const FlightsBookingsDao = require('../daos/FlightsBookingsDao')
const FlightsBookingsDaoImpl = require('../daosimplements/FlightsBookingsDaoImpl');
const BookingPayments = require('../schemas/BookingPayments');
const BookingPaymentsDel = require('../schemas/BookingPaymentsDel');
const FlightsBooking = require('../schemas/FlightsBookings');
const FlightsBookingsCanceled = require('../schemas/FlightsBookingsCanceled');
const FlightsBookingsFailed = require('../schemas/FlightsBookingsFailed');
const GdsFlightsBookings = require('../schemas/GdsFlightsBookings');
const GdsFlightsBookingsClsd = require('../schemas/GdsFlightsBookingsClsd');
const GdsFlightsTickets = require('../schemas/GdsFlightsTickets');
const GdsFlightsTicketsClsd = require('../schemas/GdsFlightsTicketsClsd');
const sendMailSrvc = require('../services/sendMailSrvc');
const SetRes = require('../SetRes');

const getFlightsBookedStsData = (reqBody, tokenData, cb) => {
  const cnfrmQry = FlightsBookingsDaoImpl.bkngCnfrmData(reqBody, tokenData);
  const qry = FlightsBookingsDaoImpl.bkngData(reqBody, tokenData);
  reqBody.status == 'Hold' && FlightsBookingsDao.userUpcomingBkngList(qry, cb);
  reqBody.status == 'Upcoming' && FlightsBookingsDao.userUpcomingBkngList(cnfrmQry, cb);
  reqBody.status == 'Cancelled' && FlightsBookingsDao.userCancelledBkngList(qry, cb);
  reqBody.status == 'Completed' && FlightsBookingsDao.userCmpltdBkngList(qry, cb);
}

const flightBookingCreate = (reqBody, tokenData, callback) => {
  const qry = FlightsBookingsDaoImpl.createBkngData(reqBody, tokenData);
  const bRes = reqBody.bookingRes.filter(val => val.bookingStatus == 'Success');
  if (bRes.length == 0) {
    const createObj = new FlightsBookingsFailed(qry);
    FlightsBookingsDao.flightBookingCreate(createObj, callback);
  } else {
    const createObj = new FlightsBooking(qry);
    FlightsBookingsDao.flightBookingCreate(createObj, callback);
  }
}
const infFlightBookingPayment = (reqBody, tokenData, callback) => {
  const qObj = FlightsBookingsDaoImpl.setBkngDataQry(reqBody, tokenData);
  FlightsBookingsDao.custFlightBookingUpdate(qObj.query, qObj.updateObj, (bResObj) => {
    if(bResObj.status == '200') {
      const bData = bResObj.resData.result;
      const bpObj = FlightsBookingsDaoImpl.setBkngPaymentData(bData, reqBody, tokenData);
      const bpQry = FlightsBookingsDaoImpl.bokingPaymentQry(reqBody.payTrxId);
      FlightsBookingsDao.deleteBookingPayment(bpQry, delBpRes => {
        const bpSave = new BookingPayments(bpObj);
        FlightsBookingsDao.flightBookingCreate(bpSave, callback);
        if(delBpRes.status == '200') {
          const bpDelObj = delBpRes.resData.result.toObject();
          const bpDelData = {...bpDelObj, _id: uuidv4(), payTrxId: bpDelObj._id};
          const bpDelSave = new BookingPaymentsDel(bpDelData);
          FlightsBookingsDao.flightBookingCreate(bpDelSave, bpDelRes => {});
        }
      });
    } else {
      callback(bResObj);
    }
  });
}

const flightBookingPaymentLink = (reqBody, tokenData, inf365atoken, callback) => {
  const obj = FlightsBookingsDaoImpl.setEmpPayment(reqBody, tokenData);
  const createData = new EmployerPayments(obj);
  FlightsBookingsDao.flightBookingCreate(createData, resObj => {
    if (resObj.status == '200') {
      if (reqBody.fbReqBody?.flightData?.consolidator == 'gds3'){
        const qry = FlightsBookingsDaoImpl.updQry(reqBody.fbReqBody.bookingData?.bookingId);
        FlightsBookingsDao.flightBookingListByBookingId(qry, bRes => {
          sendMailSrvc.sendBookingEmail(reqBody, 'CC', bRes.resData.result, 'Hold');
        });
      } else {
        APiCallSrvc.paymentSendLink(reqBody, inf365atoken, resObj => {})
      }
      callback(resObj);
    } else {
      callback(resObj);
    }
  });
}
const flightBookingEmpPayment = (reqBody, callback) => {
  const qry = FlightsBookingsDaoImpl.empPaymentQry(reqBody);
  FlightsBookingsDao.employerPayment(qry, resObj => {
    if (resObj.status == '200') {
      let data = resObj.resData.result;
      const crTime = moment();
      const expt = moment(data.expTime, 'YYYY-MM-DD HH:mm:ss').add(1, 'day');
      const rExpt = expt.diff(crTime, 'seconds');
      data = { ...data.toObject(), rExpt };
      const eRes = SetRes.responseData(data)
      callback(eRes);
    } else {
      callback(resObj);
    }
  });
}

const flightBookingEmpPaymentStsUpd = (reqBody, callback) => {
  const qry = FlightsBookingsDaoImpl.empPaymentQry(reqBody);
  const updObj = FlightsBookingsDaoImpl.empPaymentStsUpdate();
  FlightsBookingsDao.employerPaymentUpdate(qry, updObj,  resObj => {
    callback(resObj);
  });
}

const flightBookingListByBookingId = (reqBody, callback) => {
  const qry = FlightsBookingsDaoImpl.flightBookingListByBookingId(reqBody);
  FlightsBookingsDao.flightBookingListByBookingId(qry, callback);
}

const flightBookingCancelStatus = (reqBody, callback) => {
  const qry = FlightsBookingsDaoImpl.empPaymentQry(reqBody);
  FlightsBookingsDao.userUpcomingBkngData(qry, resObj => {
    resObj.status == '200' && setCancelledBkng(resObj.resData?.result, callback);
  });
}

const postCustflightItrnryDetails = (reqBody, tData, callback) => {
  const qry = FlightsBookingsDaoImpl.custItnryByBkgId(reqBody.bookingData.bookingId);
  FlightsBookingsDao.getCustIternaryData(qry, resObj => {
    if (resObj.status == '200') {
      const fbData = FlightsBookingsDaoImpl.updateItrnryData(reqBody, tData);
      FlightsBookingsDao.getCustIternaryStatusUpdate(qry, fbData, callback);
    } else if (resObj.status == '204') {
      const fbData = FlightsBookingsDaoImpl.setFlightItnryDetails(reqBody, tData);
      const createData = new CustIternaryBody(fbData);
      FlightsBookingsDao.flightBookingCreate(createData, callback);
    } else {
      callback(resObj);
    }
  });
}

const getCustIternaryData = (reqBody, callback) => {
  const qry = FlightsBookingsDaoImpl.custItnryQry(reqBody.id);
  FlightsBookingsDao.getCustIternaryData(qry, callback);
}

const custFlightBookingUpdate = (reqBody, tData, callback) => {
  const qry = FlightsBookingsDaoImpl.updQry(reqBody.bookingData?.bookingId);
  const updObj = FlightsBookingsDaoImpl.setUpdateBooking(reqBody, tData);
  FlightsBookingsDao.custFlightBookingUpdate(qry, updObj, resObj => {
    if (resObj.status == '200') {
      const bRes = reqBody.bookingRes.filter(val => val.bookingStatus == 'Success');
      if (bRes.length == 0) {
        const obj = FlightsBookingsDaoImpl.setCompletedBkngData(resObj.resData?.result, 'Failed');
        const createObj = new FlightsBookingsFailed(obj);
        FlightsBookingsDao.flightBookingCreate(createObj, callback);
      } else {
        callback(resObj);
      }
    } else {
      callback(resObj);
    }
  });
}

const getCustIternaryDataByBkgId = (reqBody, callback) => {
  const qry = FlightsBookingsDaoImpl.custItnryByBkgId(reqBody.bookingId);
  FlightsBookingsDao.getCustIternaryData(qry, callback);
}

const getCustIternaryStatusUpdate = (reqBody, callback) => {
  const qry = FlightsBookingsDaoImpl.custItnryQry(reqBody.id);
  const updObj = FlightsBookingsDaoImpl.CustItnryStsUpdate();
  FlightsBookingsDao.getCustIternaryStatusUpdate(qry, updObj,  resObj => {
    callback(resObj);
  });
}

const getCustGdsFlightBookings = (reqBody, tData, callback) => {
  const crtObj = FlightsBookingsDaoImpl.createGdsData(reqBody, tData);
  if (reqBody.isBooking) {
    if (reqBody.err) {
      const data = new GdsFlightsBookingsClsd(crtObj);
      FlightsBookingsDao.flightBookingCreate(data, callback);
    } else {
      const data = new GdsFlightsBookingsClsd(crtObj);
      FlightsBookingsDao.flightBookingCreate(data, res => {});
      if(reqBody.bStatus == 'Booked') {
        const data1 = new GdsFlightsBookings(crtObj);
        FlightsBookingsDao.flightBookingCreate(data1, callback);
      }
    }
  } else {
    if (reqBody.err) {
      const data = new GdsFlightsTicketsClsd(crtObj);
      FlightsBookingsDao.flightBookingCreate(data, callback);
    } else {
      const data = new GdsFlightsTicketsClsd(crtObj);
      FlightsBookingsDao.flightBookingCreate(data, res => {});
      const data1 = new GdsFlightsTickets(crtObj);
      FlightsBookingsDao.flightBookingCreate(data1, callback);
    }
  }
}

const custResendBookingInfo = (reqBody, callback) => {
  const qry = FlightsBookingsDaoImpl.updQry(reqBody.bookingId);
  FlightsBookingsDao.flightBookingListByBookingId(qry, res => {
    const data = res.resData.result;
    sendMailSrvc.sendBookingEmail(reqBody, 'CC', data, 'Confirmed');
    callback(res);
  });
}

const infFBPaymentStatus = (payTrxId, callback) => {
  const qObj = FlightsBookingsDaoImpl.setFBPaymentStatus(payTrxId);
  FlightsBookingsDao.getBookingPayment(qObj.query, resObj => {
    if(resObj.status == '200') {
      const bpObj = resObj.resData.result.toObject();
      if(bpObj.payStatus == 'Paid') {
        const bpResObj = SetRes.responseData(bpObj);
        callback(bpResObj);
      } else {
        APiCallSrvc.infFBPaymentStatus(bpObj.payOrderId, (err, psRes) => {
          if(!err) {
            const psData = psRes.resData.result;
            if(psData?.Success && psData?.Data?.result?.orderId) {
              if(psData.Data.result?.status == 'Paid') {
                FlightsBookingsDao.updateBookingPayment(qObj.query, qObj.updateObj, fbpResObj => {
                  FlightsBookingsDao.flightBookingListByBookingId({_id: bpObj.fbId}, fbResObj => {
                    if(fbResObj.status == '200') {
                      const fbData = fbResObj.resData.result.toObject();
                      APiCallSrvc.infFBOrderTicket({bpObj, fbData}, (err, ftoRes) => {
                        if(ftoRes?.resData?.result) {
                          const fbQry = FlightsBookingsDaoImpl.setFlightBookingQuery(bpObj, fbData, ftoRes.resData.result);
                          FlightsBookingsDao.custFlightBookingUpdate(fbQry.query, fbQry.updateObj, fbuRes => {
                            fbuRes.status == '200' && sendMailSrvc.sendBookingEmail(fbpResObj.resData?.result, 'CC', fbuRes.resData?.result, 'Confirmed');
                          });
                        }
                        const bpResObj = (fbpResObj.status == '200' ? fbpResObj : SetRes.responseData({...bpObj, ...qObj.updateObj}));
                        callback(bpResObj);
                      });
                    } else {
                      const bpResObj = (fbpResObj.status == '200' ? fbpResObj : SetRes.responseData({...bpObj, ...qObj.updateObj}));
                      callback(bpResObj);
                    }
                  });
                });
              } else callback(resObj);
            } else if(psData?.Success && psData?.Data?.result?.error) {
              const errRes = SetRes.noData({message: 'Gds3 Get payment status failed', ...bpObj, error: psData?.Data?.result?.error});
              callback(errRes);
            } else {
              const errRes = SetRes.noData({message: 'Gds3 Get payment status failed', ...bpObj});
              callback(errRes);
            }
          } else {
            const eRes = SetRes.noData(bpObj);
            callback(eRes);
          }
        });
      }
    } else callback(resObj);
  });
}

const infCCAvnUpdateFlightBooking = (reqBody, callback) => {
  FlightsBookingsDao.flightBookingListByBookingId({bookingId: reqBody.bookingId}, fbResObj => {
    if(fbResObj.status == '200') {
      const qry = FlightsBookingsDaoImpl.updQry(reqBody.bookingId);
      const updObj = FlightsBookingsDaoImpl.setCCAvnUpdateData(fbResObj.resData.result, reqBody.bookResponse);
      FlightsBookingsDao.custFlightBookingUpdate(qry, updObj, resObj => {
        if (resObj.status == '200') {
          const bRes = reqBody.bookResponse.filter(val => val.bookingStatus == 'Success');
          if (bRes.length == 0) {
            FlightsBookingsDao.upcomingDelete(qry, delRes => {
              const obj = FlightsBookingsDaoImpl.setCompletedBkngData(resObj.resData?.result, 'Failed');
              const createObj = new FlightsBookingsFailed(obj);
              FlightsBookingsDao.flightBookingCreate(createObj, callback);  
            });
          } else {
            callback(resObj);
          }
        } else {
          callback(resObj);
        }
      });
    } else {
      callback(fbResObj);
    }
  });
}
module.exports = {
  getFlightsBookedStsData, flightBookingCreate, infFlightBookingPayment,
  flightBookingPaymentLink, flightBookingEmpPayment, flightBookingEmpPaymentStsUpd, flightBookingListByBookingId,
  flightBookingCancelStatus, postCustflightItrnryDetails, getCustIternaryData, custFlightBookingUpdate, getCustIternaryDataByBkgId, getCustIternaryStatusUpdate,
  getCustGdsFlightBookings, custResendBookingInfo, infFBPaymentStatus, infCCAvnUpdateFlightBooking
};

const setCancelledBkng = (bkngObj, cb) => {
  const delQry = FlightsBookingsDaoImpl.delQry(bkngObj);
  FlightsBookingsDao.upcomingDelete(delQry, resObj => {});
  const obj = FlightsBookingsDaoImpl.setCompletedBkngData(bkngObj, 'Cancelled');
  const createObj =  new FlightsBookingsCanceled(obj);
  FlightsBookingsDao.flightBookingCreate(createObj, resObj => {
    cb(resObj);
  });
}