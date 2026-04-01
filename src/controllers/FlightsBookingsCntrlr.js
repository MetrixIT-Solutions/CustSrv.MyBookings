/**
* Copyright (C) Skill Works IT - All Rights Reserved
* Unauthorized copying of this file, via any medium is strictly prohibited
* Proprietary and confidential
* Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
*/


const FlightsBookingsSrvc = require('../services/FlightsBookingsSrvc')
const FlightsBookingsCntrlrVldns = require('../controllers/FlightsBookingsCntrlrVldns');
const SetRes = require('../SetRes');

const util = require('../lib/util');
const tokens = require('../tokens');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiResponse(res, resObj);
}

const getFlightsBookedStsData = (req, res) => {
  const bv = FlightsBookingsCntrlrVldns.bkngstatusVldn(req);
  if (bv.isTrue) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      if (tknVldn.isTrue) {
        FlightsBookingsSrvc.getFlightsBookedStsData(req.body, tData.tokenData, (resObj) => {
          util.sendApiResponse(res, resObj);
        });
      } else {
        util.sendApiResponse(res, tknVldn.result);
      }
    });
  } else {
    util.sendApiResponse(res, bv.result);
  }
}

const flightBookingCreate = (req, res) => {
  const bv = FlightsBookingsCntrlrVldns.bkngsCreateVldn(req);
  if (bv.isTrue) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      if (tknVldn.isTrue) {
        FlightsBookingsSrvc.flightBookingCreate(req.body, tData.tokenData, (resObj) => {
          util.sendApiResponse(res, resObj);
        });
      } else {
        util.sendApiResponse(res, tknVldn.result);
      }
    });
  } else {
    util.sendApiResponse(res, bv.result);
  }
}
const infFlightBookingPayment = (req, res) => {
  if (req.headers.inf365atoken) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      const tokenData = tknVldn.isTrue ? tData.tokenData : {};
      FlightsBookingsSrvc.infFlightBookingPayment(req.body, tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    });
  } else {
    FlightsBookingsSrvc.infFlightBookingPayment(req.body, {}, (resObj) => {
      util.sendApiResponse(res, resObj);
    });
  }
}

const flightBookingPaymentLink = (req, res) => {
  const bv = FlightsBookingsCntrlrVldns.paymentLinkVldn(req);
  if (bv.isTrue) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      if (tknVldn.isTrue) {
        FlightsBookingsSrvc.flightBookingPaymentLink(req.body, tData.tokenData,  req.headers.inf365atoken, (resObj) => {
          util.sendApiResponse(res, resObj);
        });
      } else {
        util.sendApiResponse(res, tknVldn.result);
      }
    });
  } else {
    util.sendApiResponse(res, bv.result);
  }
}

const flightBookingEmpPayment = (req, res) => {
  FlightsBookingsSrvc.flightBookingEmpPayment(req.body, (resObj) => {
    util.sendApiResponse(res, resObj);
  });
}

const flightBookingEmpPaymentStsUpd = (req, res) => {
  FlightsBookingsSrvc.flightBookingEmpPaymentStsUpd(req.body, (resObj) => {
    util.sendApiResponse(res, resObj);
  });
}

const flightBookingListByBookingId = (req, res) => {
  const bv = FlightsBookingsCntrlrVldns.bkngsListVldn(req);
  if (bv.isTrue) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      if (tknVldn.isTrue) {
        FlightsBookingsSrvc.flightBookingListByBookingId(req.body,  (resObj) => {
            util.sendApiResponse(res, resObj);
          });
      } else {
        util.sendApiResponse(res, tknVldn.result);
      }
    });
  } else {
    util.sendApiResponse(res, bv.result);
  }
}

const flightBookingCancelStatus = (req, res) => {
  const bv = FlightsBookingsCntrlrVldns.bkngsCancelVldn(req);
  if (bv.isTrue) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      if (tknVldn.isTrue) {
        FlightsBookingsSrvc.flightBookingCancelStatus(req.body,  (resObj) => {
            util.sendApiResponse(res, resObj);
          });
      } else {
        util.sendApiResponse(res, tknVldn.result);
      }
    });
  } else {
    util.sendApiResponse(res, bv.result);
  }
}

const postCustflightItrnryDetails = (req, res, next) => {
  // const valid = FSCntrlrVldns.getFlightsSearchResults(req);
  // if (valid.flag) {
    if (req.headers.inf365atoken) {
      tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
        const tv = FlightsBookingsCntrlrVldns.tknVldn(tData);
        if (tv.isTrue) {
          FlightsBookingsSrvc.postCustflightItrnryDetails(req.body, tData.tokenData, (resObj) => {
            util.sendApiResponse(res, resObj);
          });
        } else {
          util.sendApiResponse(res, tv.result);
        }
      });
    } else {
      FlightsBookingsSrvc.postCustflightItrnryDetails(req.body, {}, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    }
  // } else {
  //   util.sendApiResponse(res, valid.result);
  // }
}


const getCustIternaryData = (req, res, next) => {
  // const valid = FSCntrlrVldns.getFlightsSearchResults(req);
  // if (valid.flag) {
    if (req.headers.inf365atoken) {
      tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
        const tv = FlightsBookingsCntrlrVldns.tknVldn(tData);
        if (tv.isTrue) {
          FlightsBookingsSrvc.getCustIternaryData(req.body, (resObj) => {
            util.sendApiResponse(res, resObj);
          });
        } else {
          util.sendApiResponse(res, tv.result);
        }
      });
    } else {
      FlightsBookingsSrvc.getCustIternaryData(req.body, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    }
  // } else {
  //   util.sendApiResponse(res, valid.result);
  // }
}

const custFlightBookingUpdate = (req, res, next) => {
  // const valid = FSCntrlrVldns.getFlightsSearchResults(req);
  // if (valid.flag) {
    if (req.headers.inf365atoken) {
      tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
        const tv = FlightsBookingsCntrlrVldns.tknVldn(tData);
        if (tv.isTrue) {
          FlightsBookingsSrvc.custFlightBookingUpdate(req.body, tData.tokenData, (resObj) => {
            util.sendApiResponse(res, resObj);
          });
        } else {
          util.sendApiResponse(res, tv.result);
        }
      });
    } else {
      FlightsBookingsSrvc.custFlightBookingUpdate(req.body, {}, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    }
  // } else {
  //   util.sendApiResponse(res, valid.result);
  // }
}

const getCustIternaryDataByBkgId = (req, res, next) => {
  const bv = FlightsBookingsCntrlrVldns.iternaryDataByBkgId(req);
  if (bv.isTrue) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      if (tknVldn.isTrue) {
        FlightsBookingsSrvc.getCustIternaryDataByBkgId(req.body,  (resObj) => {
            util.sendApiResponse(res, resObj);
          });
      } else {
        util.sendApiResponse(res, tknVldn.result);
      }
    });
  } else {
    util.sendApiResponse(res, bv.result);
  }
}

const getCustIternaryStatusUpdate = (req, res) => {
  FlightsBookingsSrvc.getCustIternaryStatusUpdate(req.body, (resObj) => {
    util.sendApiResponse(res, resObj);
  });
}

const getCustGdsFlightBookings = (req, res) => {
  // const bv = FlightsBookingsCntrlrVldns.iternaryDataByBkgId(req);
  if (req.headers.inf365atoken) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      if (tknVldn.isTrue) {
        FlightsBookingsSrvc.getCustGdsFlightBookings(req.body, tData.tokenData, (resObj) => {
            util.sendApiResponse(res, resObj);
          });
      } else {
        util.sendApiResponse(res, tknVldn.result);
      }
    });
  } else {
    FlightsBookingsSrvc.getCustGdsFlightBookings(req.body, {}, (resObj) => {
      util.sendApiResponse(res, resObj);
    });
  }
}

const custResendBookingInfo = (req, res) => {
  // const bv = FlightsBookingsCntrlrVldns.iternaryDataByBkgId(req);
  // if (bv.isTrue) {
    tokens.custUserRefreshToken(req.headers.inf365atoken, res, tData => {
      const tknVldn = FlightsBookingsCntrlrVldns.tknVldn(tData);
      if (tknVldn.isTrue) {
        FlightsBookingsSrvc.custResendBookingInfo(req.body, (resObj) => {
            util.sendApiResponse(res, resObj);
          });
      } else {
        util.sendApiResponse(res, tknVldn.result);
      }
    });
  // } else {
  //   util.sendApiResponse(res, bv.result);
  // }
}

const infFBPaymentStatus = (req, res, next) => {
  if(req.params.payTrxId) {
    FlightsBookingsSrvc.infFBPaymentStatus(req.params.payTrxId, (resObj) => {
      util.sendApiResponse(res, resObj);
    });
  } else {
    const resObj = SetRes.mandatory();
    util.sendApiResponse(res, resObj);
  }
}

const infCCAvnUpdateFlightBooking = (req, res, next) => {
  if(req.body.bookResponse) {
    FlightsBookingsSrvc.infCCAvnUpdateFlightBooking(req.body, (resObj) => {
      util.sendApiResponse(res, resObj);
    });
  } else {
    const resObj = SetRes.mandatory();
    util.sendApiResponse(res, resObj);
  }
}

module.exports = {
  apiServerStatus, getFlightsBookedStsData, flightBookingCreate, infFlightBookingPayment, flightBookingPaymentLink,
  flightBookingEmpPayment, flightBookingEmpPaymentStsUpd, flightBookingListByBookingId, flightBookingCancelStatus, postCustflightItrnryDetails,
  getCustIternaryData, custFlightBookingUpdate, getCustIternaryDataByBkgId, getCustIternaryStatusUpdate, getCustGdsFlightBookings, custResendBookingInfo,
  infFBPaymentStatus, infCCAvnUpdateFlightBooking
};
