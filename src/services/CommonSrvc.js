/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var moment = require('moment');

'use strict';

const currUTCObj = () => {
  const utcMoment = moment.utc();
  const currUTCDtTmStr = utcMoment.format('YYYY-MM-DD HH:mm:ss');
  const currUTCDtTmNum = moment(currUTCDtTmStr, 'YYYY-MM-DD HH:mm:ss').valueOf();
  const currUTCDtTm = new Date(currUTCDtTmStr);
  const currUTCYear = utcMoment.format('YYYY');
  const currUTCMonth = utcMoment.format('MM');
  const currUTCDay = utcMoment.format('DD');
  return {currUTCDtTmStr, currUTCDtTmNum, currUTCDtTm, currUTCYear, currUTCMonth, currUTCDay};
}

const currUTC = (type) => {
  const utcMoment = moment.utc();
  const currUTCDtTmStr = utcMoment.format('YYYY-MM-DD HH:mm:ss');
  switch(type) {
    case 'Num':
      const currUTCDtTmNum = moment(currUTCDtTmStr, 'YYYY-MM-DD HH:mm:ss').valueOf();
      return currUTCDtTmNum;
    case 'DtTm':
      const currUTCDtTm = new Date(currUTCDtTmStr);
      return currUTCDtTm;
    default:
      return currUTCDtTmStr;
  }
}

const isJsonEmpty = (obj) => {
  for(var key in obj) {
    if(obj.hasOwnProperty(key))
      return false;
  }
  return true;
}

// --- Delete Folder === //
const dltFolder = (filesPath) => {
  if (filesPath && filesPath.length > 0) {
    var folder = filesPath[0].destination || '';
    rimraf(folder, function () { });
  }
}


module.exports = {
  currUTCObj, currUTC,
  isJsonEmpty, dltFolder,
}
