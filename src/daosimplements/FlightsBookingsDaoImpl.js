/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const { v4: uuidv4 } = require('uuid');
var config = require('config');
var moment = require('moment');

const CommonSrvc = require('../services/CommonSrvc');
const tokens = require('../tokens');
const userType = 'Customer';

const payStatus = 'Pending';

const bkngCnfrmData = (reqBody, tokenData) => {
  return { delFlag: false, bUser: tokenData.iss, bStatus: {$nin: ['Failed', 'Hold'] }};
}
const setBkngDataQry = (reqBody, tokenData) => {
  const cardDetails = reqBody.BookItineraryPaymentDetail ? JSON.stringify(reqBody.BookItineraryPaymentDetail?.BookItineraryCCDetails || {}) : '{}';
  const billingDetails = reqBody.BookItineraryBillingAddress ? JSON.stringify(reqBody.BookItineraryBillingAddress) : '{}';
  const currentUTC = CommonSrvc.currUTCObj();

  const query = {_id: reqBody.fbId};
  const updateObj = {
    cardDetails, billingDetails,

    uuType: userType,
    uUser: tokenData.iss ? tokenData.iss : 'INF365GUESTUID',
    uuName: tokenData.pn ? tokenData.pn : (reqBody.bookingData && reqBody.bookingData?.contactInfo?.ecn && reqBody.bookingData.contactInfo.ecn.length ? reqBody.bookingData.contactInfo.ecn[0] : 'Guest User'),
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };

  return {query, updateObj};
}
const bokingPaymentQry = (_id) => ({_id});
const setBkngPaymentData = (bData, reqBody, tokenData) => setBkngPaymentSchema(bData, reqBody, tokenData);

const bkngData = (reqBody, tokenData) => {
  return { delFlag: false, bUser: tokenData.iss, bStatus: reqBody.status }
}

const createBkngData = (reqBody, tokenData) => {
  const tripInfoDetails = reqBody.tripInfoDetails;
  const paymentType = reqBody?.BookItineraryPaymentDetail?.PaymentType ? reqBody.BookItineraryPaymentDetail.PaymentType : 'Hold';
  const searchQuery = tripInfoDetails.searchQuery;
  const tInfo = setTinfoData(reqBody.travellerDetails, paymentType);
  const flightData = reqBody.flightData;
  const fareRuleInfo =  flightData.fareRuleInformation ? flightData.fareRuleInformation : {};
  const routeInfos = setRouteInfosData(flightData, reqBody.bookingRes, searchQuery, paymentType);
  const currentUTC = CommonSrvc.currUTCObj();
  const bkngSts = reqBody.bookingRes.filter(val => val.bookingStatus == 'Success');
  const fSts = reqBody.bookingRes.filter(val => val.bookingStatus == 'Failed');
  const fareData = flightData.totalPriceInfo[0].fareAttribute;
  const bagData = flightData.totalPriceInfo[0].fDetail;
  const seatInfo = reqBody.SeatRequest && reqBody.SeatRequest.length > 0 ? setSeatReqData(reqBody.SeatRequest) : [];
  const bAmt = Number(reqBody.tBAmt.toFixed(2));
  const email = reqBody.bookingData && reqBody.bookingData.contactInfo && reqBody.bookingData.contactInfo.emails[0];
  const mrkUp = reqBody.mrkData.TF;
  const txs = reqBody.mrkData.TX;
  const cardDetails = reqBody.BookItineraryPaymentDetail ? JSON.stringify(reqBody.BookItineraryPaymentDetail?.BookItineraryCCDetails || {}) : '{}';
  const billingDetails = reqBody.BookItineraryBillingAddress ? JSON.stringify(reqBody.BookItineraryBillingAddress) : '{}';

  return {
    _id: uuidv4(),
    bookingId: reqBody.bookingData && reqBody.bookingData.bookingId,

    bUser: tokenData.iss ? tokenData.iss : 'INF365GUESTUID',
    buName: tokenData.pn ? tokenData.pn : reqBody.bookingData && reqBody.bookingData.contactInfo && reqBody.bookingData.contactInfo.ecn[0],
    buContact: reqBody.bookingData && reqBody.bookingData.contactInfo && reqBody.bookingData.contactInfo.contacts[0],
    buEmail: email.toLowerCase(),
    accessKey: reqBody.accessKey,
    gdsProvider: '',
    consolidator: '',
    productId: reqBody.bookingRes?.length ? reqBody.bookingRes[0].productId : [],
    cabinClass: searchQuery.cabinClass,
    fIdentifier: searchQuery.searchModifiers && searchQuery.searchModifiers.pft ? searchQuery.searchModifiers.pft : 'COM' ,
    paxInfo: {
      adult: tripInfoDetails.travellerType && tripInfoDetails.travellerType.ADULT,
      child: tripInfoDetails.travellerType && tripInfoDetails.travellerType.CHILD,
      infant: tripInfoDetails.travellerType && tripInfoDetails.travellerType.INFANT,
      infantOnSeat: tripInfoDetails.travellerType && tripInfoDetails.travellerType.INFANTONSEAT,
    },

    tInfo,
    cardDetails, billingDetails,
    mInfo: reqBody.mInfo ? reqBody.mInfo : [],
    bInfo: reqBody.bInfo ? reqBody.bInfo : [],
    spInfo: reqBody.spInfo ? reqBody.spInfo: [],
    seatInfo,

    route: reqBody.travellerDetails && reqBody.travellerDetails[0].tPassport == '' ? 'Domestic' : 'International',
    routeType: tripInfoDetails.selectedOption,
    routeInfos: routeInfos,

    rFailed: fSts.length > 0 ? fSts.length : 0,

    fareRule: {
      cancelAmt: fareRuleInfo && fareRuleInfo.tfr && fareRuleInfo.tfr.CANCELLATION ? fareRuleInfo.tfr.CANCELLATION[0].amount : '',
      cancelInfo: fareRuleInfo && fareRuleInfo.tfr && fareRuleInfo.tfr.CANCELLATION ? fareRuleInfo.tfr.CANCELLATION[0].policyInfo : '',
      dtchgAmt: fareRuleInfo && fareRuleInfo.tfr && fareRuleInfo.tfr.DATECHANGE ? fareRuleInfo.tfr.DATECHANGE[0].amount : '',
      dtchgInfo: fareRuleInfo && fareRuleInfo.tfr && fareRuleInfo.tfr.DATECHANGE ? fareRuleInfo.tfr.DATECHANGE[0].policyInfo : '',
    },
    fares: fareData,
    afterExchangePenalty: fareData.aFare.AfterExchangePenalty,
    afterRefundPenalty: fareData.aFare.AfterRefundPenalty,
    beforeExchangePenalty: fareData.aFare.BeforeExchangePenalty,
    beforeRefundPenalty: fareData.aFare.BeforeRefundPenalty,

    baggage: bagData.ADInfo?.baggageAllowance,

    bStatus: bkngSts.length > 0 ? (paymentType == 'Hold' ? 'Hold' : 'Confirmed') : 'Failed',
    bAmt: bAmt.toFixed(2),
    currency: reqBody.currencyCountry,
    cCountry: reqBody.currencyCountry == 'USD' ? 'USA' : reqBody.currencyCountry == 'INR' ? 'INDIA' : reqBody.currencyCountry == 'EURO' ? 'EUROPIAN COUNTRIES' : 'USA',
    cSymbol: reqBody.currencySymbol,
    cMarkup: (bAmt - mrkUp).toFixed(2),
    caMarkup: mrkUp.toFixed(2),
    bFare:  (bAmt - txs).toFixed(2),
    taxes: txs.toFixed(2),
    tstartDate: searchQuery.routeInfos && searchQuery.routeInfos[0].travelDate,
    tEndDate: searchQuery.routeInfos && searchQuery.routeInfos[searchQuery.routeInfos.length - 1].travelDate,
    pgInfo: reqBody.bookingRes?.length ? reqBody.bookingRes[0].pgInfo : {},
    fsCode: reqBody.bookingRes?.length ? reqBody.bookingRes[0].fsCode : '',

    ecName: reqBody.bookingData && reqBody.bookingData.contactInfo && reqBody.bookingData.contactInfo.ecn[0],
    eContact: reqBody.bookingData && reqBody.bookingData.contactInfo && reqBody.bookingData.contactInfo.contacts[0],
    eEmail: email.toLowerCase(),
    postCode: reqBody.postCode,
    isEmpPay: reqBody.isEmpPay,

    cuType: userType,
    cUser: tokenData.iss ? tokenData.iss : 'INF365GUESTUID',
    cuName: tokenData.pn ? tokenData.pn : reqBody.bookingData && reqBody.bookingData.contactInfo && reqBody.bookingData.contactInfo.ecn[0],
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: userType,
    uUser: tokenData.iss ? tokenData.iss : 'INF365GUESTUID',
    uuName: tokenData.pn ? tokenData.pn : reqBody.bookingData && reqBody.bookingData.contactInfo && reqBody.bookingData.contactInfo.ecn[0],
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}
const setEmpPayment = (reqBody, tokenData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const expTime = moment().add(10, 'minutes').format();
  const adultBPrc = (reqBody.adCurValue).toString() || '0';
  const childBPrc = (reqBody.chCurValue).toString() || '0';
  const infantBPrc = (reqBody.chCurValue).toString() || '0';
  const infantOnSeatBPrc = (reqBody.ifCurValue).toString() || '0';
  const adultTPrc = (reqBody.adCurTotal).toString() || '0';
  const childTPrc = (reqBody.chCurTotal).toString() || '0';
  const infantTPrc = (reqBody.chCurTotal).toString() || '0';
  const infantOnSeatTPrc = (reqBody.ifCurTotal).toString() || '0';
  const mInfo = reqBody.fbReqBody.mInfo ? reqBody.fbReqBody.mInfo : [];
  const bInfo = reqBody.fbReqBody.bInfo ? reqBody.fbReqBody.bInfo : [];
  const spInfo = reqBody.fbReqBody.spInfo ? reqBody.fbReqBody.spInfo: [];
  const _id =  reqBody.empId;
  const empEmail = reqBody.empEmail ? (reqBody.empEmail).toLowerCase() : '';
  const cEmail = reqBody.email ? (reqBody.email).toLowerCase() : '';

  return {
    _id,
    bUser: tokenData.iss,
    buId: tokenData.uid || '',
    buName: tokenData.fn || '',
    buContact: tokenData.mn || '',
    buEmail: tokenData.eid || '',
    empId: reqBody.empCode,
    empFName: reqBody.empFirstName,
    empLName: reqBody.empLastName,
    empMobCc: reqBody.emMobcc || '+91',
    empMobNum: reqBody.empContact,
    empEmail: empEmail || '',
    cName: reqBody.companyName,
    ccp: reqBody.contactPerson,
    cMobCc: reqBody.contactCode,
    cMobNum: reqBody.contactNumber,
    cEmail: cEmail,
    fareInfo: {
      adult: reqBody.adult,
      child: reqBody.child,
      infant: reqBody.infant,
      infantOnSeat: reqBody.infantOnSeat,
      adultBPrc,
      childBPrc,
      infantBPrc,
      infantOnSeatBPrc,
      adultTPrc,
      childTPrc,
      infantTPrc,
      infantOnSeatTPrc,
      cClass: reqBody.cClass
    },
    mealsInfo: mInfo,
    bagInfo: bInfo,
    spInfo: spInfo,
    seatsInfo: reqBody.fbReqBody.SeatRequest,
    currency: reqBody.currency,
    bAmt: reqBody.bAmt,
    payUrl: config.payUrl + _id,
    expTime,
    extNo: reqBody.extNo,
    payStatus,
    fbId: reqBody.fbId,
    fareType: reqBody.fareType,
    orderId: reqBody.orderId,
    payTrxId: reqBody.payTrxId,
    bookingId: reqBody.bookingId,
    conversationId: reqBody.conversationId,
    consolidator: reqBody.consolidator,
    cuType: userType,
    cUser: tokenData.iss,
    cuName: reqBody.empFirstName,
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: userType,
    uUser: tokenData.iss,
    uuName: reqBody.empFirstName,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}
const empPaymentQry = (reqBody) => {
  return {delFlag: false, _id: reqBody.id};
}

const empPaymentStsUpdate = () => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    payStatus: 'Paid',
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const flightBookingListByBookingId = (reqBody) => {
  return { delFlag: false, buEmail: (reqBody.emailId).toLowerCase(), bookingId: reqBody.bookingId }
}
const trvlDtQry = () => {
  const psntDate = moment().format('YYYY-MM-DD');
  return { delFlag: false, tstartDate: { '$lt': psntDate }}
}
const delQry = (reqBody) => {
  return {delFlag: false, _id: reqBody._id};
}

const setCompletedBkngData = (reqBody, bStatus) => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    _id: reqBody._id,
    bookingId: reqBody.bookingId,
    bUser: reqBody.bUser,
    buName: reqBody.buName,
    buContact: reqBody.buContact,
    buEmail: reqBody.buEmail,
    gdsProvider: reqBody.gdsProvider,
    consolidator: reqBody.consolidator,
    cabinClass: reqBody.cabinClass,
    fIdentifier: reqBody.fIdentifier,
    paxInfo: reqBody.paxInfo,
    tInfo: reqBody.tInfo,
    mInfo: reqBody.mInfo,
    bInfo: reqBody.bInfo,
    spInfo: reqBody.spInfo,
    seatInfo: reqBody.seatInfo,
    route: reqBody.route,
    routeType: reqBody.routeType,
    routeInfos: reqBody.routeInfos,
    fareRule: reqBody.fareRule,
    bStatus,
    currency: reqBody.currency,
    bAmt: reqBody.bAmt,
    cMarkup: reqBody.cMarkup,
    caMarkup: reqBody.caMarkup,
    bFare: reqBody.bFare,
    taxes: reqBody.taxes,
    tstartDate: reqBody.tstartDate,
    tEndDate: reqBody.tEndDate,
    ecName: reqBody.ecName,
    eContact: reqBody.eContact,
    eEmail: reqBody.eEmail,
    postCode: reqBody.postCode,
    delFlag: reqBody.delFlag,
    cuType: reqBody.cuType,
    cUser: reqBody.cUser,
    cuName: reqBody.cuName,
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: reqBody.uuType,
    uUser: reqBody.uUser,
    uuName: reqBody.uuName,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const setFlightItnryDetails = (fbReqBody, tokenData) => {
  const data = setItrnyData(fbReqBody, tokenData);
  return {
    _id: uuidv4(), 
    ...data
  };
}

const updateItrnryData = (fbReqBody, tokenData) => {
  return setItrnyData(fbReqBody, tokenData);
}

const custItnryQry = (id) => {
  return {delFlag: false, empId: id};
}

const updQry = (bookingId) => {
  return {delFlag: false, bookingId};
}

const setUpdateBooking = (reqBody, tokenData) => {
  const tripInfoDetails = reqBody.tripInfoDetails;
  const searchQuery = tripInfoDetails.searchQuery;
  const flightData = reqBody.flightData;
  const paymentType = reqBody.BookItineraryPaymentDetail ? reqBody.BookItineraryPaymentDetail.PaymentType : 'Hold';
  const routeInfos = setRouteInfosData(flightData, reqBody.bookingRes, searchQuery, paymentType);
  const bkngSts = reqBody.bookingRes.filter(val => val.bookingStatus == 'Success');
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    routeInfos: routeInfos,
    bStatus: bkngSts.length > 0 ? (paymentType == 'Hold' ? 'Hold' : 'Confirmed') : 'Failed',
    uuType: userType,
    uUser: tokenData.iss,
    uuName: tokenData.pn ? tokenData.pn : reqBody.bookingData && reqBody.bookingData.contactInfo && reqBody.bookingData.contactInfo.ecn[0],
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const custItnryByBkgId = (bookingId) => {
  return {delFlag: false, bookingId};
}

const CustItnryStsUpdate = () => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    status: 'Closed',
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const createGdsData = (reqBody, tData) => {
  return setCreateGdsData(reqBody, tData);
}

const setFBPaymentStatus = (_id) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const query = {_id};
  const updateObj = {
    payStatus: 'Paid',
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
  return {query, updateObj};
}

const setFlightBookingQuery = (bpObj, fbData, gdsRes) => {
  const query = {_id: fbData._id};
  const productId = gdsRes.bookingRes?.Data?.UniqueID ? [gdsRes.bookingRes?.Data?.UniqueID] : [];
  const fdInry =  gdsRes?.bookingDetails?.Data?.TripDetailsResult?.TravelItinerary ? gdsRes?.bookingDetails?.Data?.TripDetailsResult?.TravelItinerary : {};
  const pnr = fdInry?.Itineraries && fdInry?.Itineraries.length ? fdInry.Itineraries[0]?.ItineraryInfo?.ReservationItems[0]?.AirlinePNR : '';
  const routeInfos = fbData.routeInfos.map(item => {
    const pnrNum = pnr;
    const ticketStatus = fdInry.TicketStatus ? fdInry.TicketStatus : 'Booked';
    return {...item, productId: productId.length ? productId[0] : '', pnrNum, bookingStatus: 'Success', gdsBStatus: fdInry && fdInry.BookingStatus || 'Booked', gdsTStatus: fdInry.TicketStatus || 'Success', ticketStatus};
  });
  const tInfo = fbData.tInfo.map(item => {
    return {...item, tStatus: fdInry.TicketStatus};
  });

  return {query, updateObj: {routeInfos, tInfo, productId, bStatus: 'Confirmed'}};
}

const setCCAvnUpdateData = (fbData, bookingRes) =>  {
  const routeInfos = fbData.routeInfos.map(item => {
    const pnrObj = bookingRes.length > 0 ? bookingRes[0] : {};
    const productId = bookingRes.length > 0 ? [bookingRes[0].productId] : [];
    const pnrNum = pnrObj.PNR;
    return {...item.toObject(), productId: productId.length ? productId[0] : '', pnrNum, bookingStatus: 'Success', gdsBStatus: pnrObj.BookingStatus || 'Booked', gdsTStatus: pnrObj.gdsTStatus || 'Success', ticketStatus: pnrObj.ticketStatus, itnry: pnrObj.itinGuid, superProductId: pnrObj.superProductId ? pnrObj.superProductId : '', csdltr: pnrObj.csdltr, bookingId: pnrObj.bookingId || '', tripId: pnrObj.tripId || ''};
  });
  const tInfo = fbData.tInfo.map(item => {
    return {...item.toObject(), tStatus: bookingRes[0].ticketStatus};
  });
  return {routeInfos, tInfo, productId: [bookingRes[0].productId], bStatus: 'Confirmed'};
}

module.exports = {
  bkngData, setBkngDataQry, bokingPaymentQry, setBkngPaymentData,
  createBkngData, setEmpPayment, empPaymentQry, empPaymentStsUpdate, flightBookingListByBookingId, trvlDtQry, delQry, setCompletedBkngData, setFlightItnryDetails, updateItrnryData, custItnryQry,
  bkngCnfrmData, updQry, setUpdateBooking, custItnryByBkgId, CustItnryStsUpdate, createGdsData, setFBPaymentStatus, setFlightBookingQuery, setCCAvnUpdateData
};

const setBkngPaymentSchema = (bData, reqBody, tokenData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const card = reqBody.pcReq?.card && reqBody.pcReq?.card.number ? tokens.encrypt(JSON.stringify(reqBody.pcReq?.card), config.dbCriptoEncrypt) : '';
  const pcReq = {...reqBody.pcReq, card};
  return {
    _id: reqBody.payTrxId,
    fbId: bData._id,
    bookingId: bData.bookingId,

    bUser: bData.bUser,
    buName: bData.buName,
    buContact: bData.buContact,
    buEmail: bData.buEmail,
    buUIData: reqBody.userData,

    gdsProvider: bData.gdsProvider,
    consolidator: reqBody.consolidator,
    fareType: reqBody.fareType,
    productId: bData.productId,
    cabinClass: bData.cabinClass,
    currency: bData.currency,
    cCountry: bData.cCountry,
    cSymbol: bData.cSymbol,
    route: bData.route,
    routeType: bData.routeType,

    bAmt: bData.bAmt,
    cMarkup: bData.cMarkup,
    caMarkup: bData.caMarkup,
    // pgMarkup: , // Payment Gateway Markup: 60
    // bpgAmt: , // Booking Payment Gateway Amount: 2060
    bFare: bData.bFare,
    taxes: bData.taxes,

    pcReq, pcRes: reqBody.pcRes,

    conversationId: reqBody.conversationId,
    payOrderId: reqBody.orderId,
    payUrl: reqBody.payUrl,
    payStatus: 'Pending',

    isEmp: reqBody.isEmpPay,
    empMail: reqBody.email || '',
    empFirstName: reqBody.empFirstName || '',
    empLastName: reqBody.empLastName || '',
    empCode: reqBody.empCode || '',
    emMobcc: reqBody.emMobcc || '',
    empContact: reqBody.empContact || '',

    cuType: userType,
    cUser: tokenData.iss ? tokenData.iss : 'INF365GUESTUID',
    cuName: tokenData.pn ? tokenData.pn : (reqBody.bookingData && reqBody.bookingData?.contactInfo?.ecn && reqBody.bookingData.contactInfo.ecn.length ? reqBody.bookingData.contactInfo.ecn[0] : 'Guest User'),
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: userType,
    uUser: tokenData.iss ? tokenData.iss : 'INF365GUESTUID',
    uuName: tokenData.pn ? tokenData.pn : (reqBody.bookingData && reqBody.bookingData?.contactInfo?.ecn && reqBody.bookingData.contactInfo.ecn.length ? reqBody.bookingData.contactInfo.ecn[0] : 'Guest User'),
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const setTinfoData = (travellerData, paymentType) => {
  const data = travellerData.map(item => ({
    _id: item._id,  title: item.tTitle, pType: item.tType, fName: item.tfName, lName: item.tlName, pNum: item.tPassport, dob: item.tDoB, tStatus: paymentType == 'Hold' ? 'Hold' : 'Confirmed', piDt: item.tpIssued ? item.tpIssued : '',
    peDt: item.tpExpiry ? item.tpExpiry : '', nationality: item.tpCountry
  }));
  return data;
}
const setRouteInfosData = (flightData, bookingRes, searchQuery, paymentType) => {
  // const travellerInfos = bookingRes.itemInfos.AIR && bookingRes.itemInfos.AIR.travellerInfos ? bookingRes.itemInfos.AIR.travellerInfos.length > 0 &&  bookingRes.itemInfos.AIR.travellerInfos[0] : {};
  const data = flightData.sInfo.length > 0 && flightData.sInfo.map((item, index) => {
    const pnrObj = bookingRes.length > 1 ? bookingRes.find(val => val.itinGuid == item.id) : bookingRes[0];
    const aInfo = item.fD && item.fD.aInfo;
    const tDtStr = searchQuery.routeInfos && searchQuery.routeInfos[0].travelDate;
    // const fromCityCode = item.dInfo && item.dInfo.cityCode;
    // const toCityCode = item.aInfo && item.aInfo.cityCode;
    // const code = fromCityCode + '-' + toCityCode;
    const oB = item.oB ? {oB: item.oB} : {};
    return ({
      name: aInfo.name, code: aInfo.code, ...oB, isLcc: true, fNum: item.fD.fNum, eType: item.eType ? item.eType : item.fD.eType, fca: item.dInfo && item.dInfo.name, fcaCode: item.dInfo && item.dInfo.code, fcaCityCode: item.dInfo && item.dInfo.cityCode, fcaCity: item.dInfo && item.dInfo.city, fcaCountryCode: item.dInfo && item.dInfo.countryCode, fcaCountry: item.dInfo && item.dInfo.country,
      tca: item.aInfo && item.aInfo.name, tcaCode: item.aInfo && item.aInfo.code, tcaCityCode: item.aInfo && item.aInfo.cityCode, tcaCity: item.aInfo && item.aInfo.city, tcaCountryCode: item.aInfo && item.aInfo.countryCode, tcaCountry: item.aInfo && item.aInfo.country, pnrNum: pnrObj.PNR ? pnrObj.PNR : '', productId: pnrObj.productId ? pnrObj.productId : '', tDtStr: tDtStr, dDtStr: item.dDtStr, aDtStr: item.aDtStr, anDay: item.dDtStr !== item.aDtStr, stops: item.stops ? item.stops : 0 , duration: item.tDuration ? item.tDuration : 0, loTime: item.loTime ? item.loTime : 0,
      cabin: flightData.totalPriceInfo && flightData.totalPriceInfo[0].fDetail && flightData.totalPriceInfo[0].fDetail.ADInfo.cabinClass, ticketStatus: pnrObj.ticketStatus ? (paymentType == 'Hold' ? 'Hold' : pnrObj.ticketStatus) : 'Failed',
      itnry: pnrObj.itinGuid, superProductId: pnrObj.superProductId ? pnrObj.superProductId : '', bookingStatus: pnrObj.bookingStatus ? (paymentType == 'Hold' ? 'Hold' : pnrObj.bookingStatus) : pnrObj.bookingStatus , referenceNumber: pnrObj.referenceNumber ? pnrObj.referenceNumber : '', tripId: pnrObj.tripId ?  pnrObj.tripId : '',  productType: pnrObj.productType ? pnrObj.productType : '', clsdtr: pnrObj.csdltr ?  pnrObj.csdltr : '',
      bookingId: pnrObj.bookingId ? pnrObj.bookingId : '', gdsBStatus: pnrObj.gdsBStatus || '', gdsTStatus: pnrObj.gdsTStatus || ''
    });
  })
  return data;
}

const setSeatReqData = (seatData) => {
  const data = seatData.length > 0 && seatData.map((item) => ({
    paxCount: item.PaxCount, subTotalAmnt: item.SubTotalAmnt, selectedSeatsNames: item.SelectedSeatsNames, _id: item._id,
    seatAssignmentFee: item.SeatAssignmentFee, origin: item.origin, destination: item.destination, flightNum: item.flightNum, airline: item.airline, selectedSeats: item.SelectedSeats
  }));
  return data;
}

const setCreateGdsData = (reqObj, tData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4(),
    bookingId: reqObj.bookingId,
    bUser: tData?.iss ? tData.iss : (reqObj?.bUser ? reqObj.bUser : ''),
    buName: tData?.pn ? tData?.pn : (reqObj?.buName ? reqObj.buName : ''),
    buContact: tData?.mn ? tData?.mn : (reqObj?.buContact ? reqObj.buContact : ''),
    buEmail: tData?.mp ? tData?.mp : (reqObj?.buEmail ? reqObj.buEmail : ''),
    consolidator: reqObj.consolidator,
    cabinClass: reqObj.cabinClass,
    reqBody: reqObj.gdsReq,
    resBody: reqObj.gdsRes,
    bStatus: reqObj.bStatus,
    tStatus: reqObj.tStatus,
    infReq: reqObj.infReq,
    cuType: userType,
    cUser: tData?.iss ? tData.iss : (reqObj?.bUser ? reqObj.bUser : 'INF365GUESTUID'),
    cuName: tData?.pn ? tData?.pn : (reqObj?.buName ? reqObj.buName : 'Guest'),
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: userType,
    uUser: tData?.iss ? tData.iss : (reqObj?.bUser ? reqObj.bUser : 'INF365GUESTUID'),
    uuName: tData?.pn ? tData?.pn : (reqObj?.buName ? reqObj.buName : 'Guest'),
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const setItrnyData = (fbReqBody, tokenData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    fbReqBody,
    bookingId: fbReqBody.bookingData.bookingId,
    empId: uuidv4(),
    status: 'Active',

    cuType: 'Customer',
    cUser: tokenData.iss || 'SUPERADMIN',
    cuName: tokenData.pn || 'superadmin',
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: 'Customer',
    uUser: tokenData.iss || 'SUPERADMIN',
    uuName: tokenData.pn || 'superadmin',
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  }
}
