/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var axios = require('axios');
var config = require('config');

const paymentSendLink = (data, inf365atoken, callback) => {
  const headers = { headers: {inf365atoken} };
  axios.post(config.emplyrPaymentSendLinkAPI, data, headers)
    .then((res) => callback(res.data)).catch((err) => callback({}));
}

const getUserSsnData = (data, callback) => {
  axios.post(config.apiUserDomain + 'inf365/custs/user/session', data)
    .then((res) => callback(null, res.data)).catch((err) => {callback(err, err?.response?.data || {})});
}

const getItserveData = (data, callback) => {
  axios.post(config.apiUserDomain + 'inf365/custs/itserve/session', data)
    .then((res) => callback(null, res.data)).catch((err) => {callback(err, err?.response?.data || {})});
}

const infFBPaymentStatus = (payOrderId, callback) => {
  axios.post(config.infFBPaymentStatusAPI, {payOrderId}).then((res) => callback(null, res.data))
  .catch((err) => {callback(err, err?.response?.data || {})});
}
const infFBOrderTicket = (bpObj, callback) => {
  axios.post(config.infFBOrderTicketAPI, bpObj).then((res) => callback(null, res.data)).catch((err) => callback(err, err?.response?.data || {}));
}

module.exports = {
  paymentSendLink, getUserSsnData, getItserveData, infFBPaymentStatus, infFBOrderTicket
};