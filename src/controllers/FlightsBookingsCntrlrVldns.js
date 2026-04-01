/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */
const SetRes = require('../SetRes');

const bkngstatusVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.inf365atoken) {
    const te = SetRes.tokenRequired();
    return { isTrue: false, result: te };
  } else if (!reqBody.status) {
    const ad = SetRes.mandatory();
    return { isTrue: false, result: ad };
  } else {
    return { isTrue: true };
  }
}

const bkngsCreateVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.inf365atoken) {
    const te = SetRes.tokenRequired();
    return { isTrue: false, result: te };
  } else if (!reqBody.bookingRes || !reqBody.flightData || !reqBody.tripInfoDetails) {
    const ad = SetRes.mandatory();
    return { isTrue: false, result: ad };
  } else {
    return { isTrue: true };
  }
}

const tknVldn = (tokenData) => {
  if (!tokenData) {
    const it = SetRes.tokenInvalid();
    return { isTrue: false, result: it };
  } else if (tokenData.isExpired) {
    const te = SetRes.tokenExpired();
    return { isTrue: false, result: te };
  } else {
    return { isTrue: true };
  }
}

const paymentLinkVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.inf365atoken) {
    const te = SetRes.tokenRequired();
    return { isTrue: false, result: te };
  } else if (!reqBody.email) {
    const ad = SetRes.mandatory();
    return { isTrue: false, result: ad };
  } else {
    return { isTrue: true };
  }
}

const bkngsListVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.inf365atoken) {
    const te = SetRes.tokenRequired();
    return { isTrue: false, result: te };
  } else if (!reqBody.emailId || !reqBody.bookingId) {
    const ad = SetRes.mandatory();
    return { isTrue: false, result: ad };
  } else {
    return { isTrue: true };
  }
}

const bkngsCancelVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.inf365atoken) {
    const te = SetRes.tokenRequired();
    return { isTrue: false, result: te };
  } else if (!reqBody.id) {
    const ad = SetRes.mandatory();
    return { isTrue: false, result: ad };
  } else {
    return { isTrue: true };
  }
}

const iternaryDataByBkgId = (req) => {
  const reqBody = req.body;
  if (!req.headers.inf365atoken) {
    const te = SetRes.tokenRequired();
    return { isTrue: false, result: te };
  } else if (!reqBody.bookingId) {
    const ad = SetRes.mandatory();
    return { isTrue: false, result: ad };
  } else {
    return { isTrue: true };
  }
}

module.exports = {
  bkngstatusVldn, tknVldn, bkngsCreateVldn, paymentLinkVldn, bkngsListVldn, bkngsCancelVldn, iternaryDataByBkgId
};
