var XMLHttpRequest = require("xmlhttprequest").XMLHttpRequest;
var config = require('config');

var moment = require('moment');
const sendEmail = require('../../config/mail');

const sendBookingEmail = (reqBody, PaymentType, resData, bStatus) => {
  const payType = PaymentType == 'CC' ? 'by Credit Card' : 'NA';
  const htc1 = 
  `<!DOCTYPE HTML PUBLIC "-//W3C//DTD XHTML 1.0 Transitional //EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
    <html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
    <head>
    <!--[if gte mso 9]>
    <xml>
    <o:OfficeDocumentSettings>
        <o:AllowPNG/>
        <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </xml>
    <![endif]-->
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="x-apple-disable-message-reformatting">
    <!--[if !mso]><!-->
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <!--<![endif]-->
    <title></title>
    <style type="text/css">
      @media only screen and (min-width: 620px) {
      .u-row {
      width: 600px !important;
      }
      .u-row .u-col {
      vertical-align: top;
      }
      .u-row .u-col-100 {
      width: 600px !important;
      }
      }
      @media (max-width: 620px) {
      .u-row-container {
      max-width: 100% !important;
      padding-left: 0px !important;
      padding-right: 0px !important;
      }
      .u-row .u-col {
      min-width: 320px !important;
      max-width: 100% !important;
      display: block !important;
      }
      .u-row {
      width: 100% !important;
      }
      .u-col {
      width: 100% !important;
      }
      .u-col>div {
      margin: 0 auto;
      }
      }
      body {
      margin: 0;
      padding: 0;
      }
      table,
      tr,
      td {
      vertical-align: top;
      border-collapse: collapse;
      }
      p {
      margin: 0;
      }
      .ie-container table,
      .mso-container table {
      table-layout: fixed;
      }
      * {
      line-height: inherit;
      }
      a[x-apple-data-detectors='true'] {
      color: inherit !important;
      text-decoration: none !important;
      }
      table,
      td {
      color: #000000;
      }
      #u_body a {
      color: #0000ee;
      text-decoration: underline;
      }
    </style>
    <!--[if !mso]><!-->
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">
    <!--<![endif]-->
    </head>
    <body class="clean-body u_body" style="margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #f9f9f9;color: #000000">
  <!--[if IE]>
  <div class="ie-container">
  <![endif]-->
  <!--[if mso]>
  <div class="mso-container">
  <![endif]-->
  <table width="100%" bgcolor="#fbfbfb" border="0" cellspacing="0" cellpadding="0">
  <tbody>
  <tr>
  <td>
  <table align="center" border="0" cellspacing="0" cellpadding="0" style="font-family: 'Montserrat', sans-serif;font-size:12px;color:#adadad;text-align:left;max-width:620px;border:1px solid #fbfbfb">
  <tbody>
  <tr>
  <td width="620">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#ffffff">
      <tbody>
          <tr bgcolor="#0067b4">
            <td></td>
        <td height="1"><img src="https://ci5.googleusercontent.com/proxy/hnmb0PixVPBoC36HHcFdtyNfhR9Lumf0SXBdxnIKsznbZnLNt34M8G9Hzqmx2r62x9U0IWJVZtEzjL_-5HEY8MHQ8icgVrpUy9myHrFlvFpzHZTaMjEpsl5qOuSI=s0-d-e1-ft#https://img.https://indifly365.com//content/air-pay-book-service/css/images/604_zero.gif" width="1px" style="width:1px" height="1" vspace="0" hspace="0" align="left" class="CToWUd" data-bit="iit"></td>
        <td></td>
      </tr>
      <tr bgcolor="#0067b4">
        <td></td>
        <td>
            <table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tbody>
                  <tr>
                    <td height="10" colspan="2"></td>
                  </tr>
                  <tr>
                    <td>
                        <table border="0" align="center" cellspacing="0" cellpadding="0">
                          <tbody>
                              <tr>
                                <td>
                                    <a href="${config.uiDomain}" target="_blank">
                                      <div style="width:100%"><img src="${config.ailPathDomain}/imgs/indifly365-logo.png" alt="www.indifly365.com" title="https://indifly365.com/" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:25px;color:#0595b7;max-width:213px;width:220px" vspace="0" hspace="0" align="left" class="CToWUd" data-bit="iit"></div>
                                    </a>
                                </td>
                              </tr>
                          </tbody>
                        </table>
                    </td>
                  </tr>
                  <tr>
                    <td height="15" colspan="2"></td>
                  </tr>
              </tbody>
            </table>
        </td>
        <td></td>
      </tr>
      <tr>
        <td colspan="3" style="border-top:1px solid #dededd;font-size:1px;color:#ffffff" height="17">.</td>
      </tr>
      <tr>
      <td colspan="3">
      <table width="100%" border="0" cellspacing="0" cellpadding="0">
      <tbody>
      <tr>
      <td width="15"></td>
      <td width="80" valign="top"><img src="${config.ailPathDomain}/imgs/icons/check.png" width="60" height="60"  hspace="0" align="left" class="CToWUd" data-bit="iit"></td>
      <td valign="top">
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="font-family: 'Montserrat', sans-serif;font-size:14px;color:#666766">`

  let htc2 = ''
    settrvlsInfo(resData.tInfo, htc1,  htc2, 0, bStatus, resData, reqBody, payType)
  }

module.exports = {
  sendBookingEmail
}
const settrvlsInfo = (tInfo, htc1, htc2, i, bStatus, resData, reqBody, payType) => {
  if (i < tInfo.length) {
    const tData = tInfo[i];
    htc2 = htc2 + `<tr>
    <td colspan="2" height="15"></td>
    </tr>
    
    <tr style="border-bottom:1px solid #d7d7d7">
    <td width="220px">${tData.title} ${tData.fName} ${tData.lName}</td>
    <td width="145px"> ${bStatus == 'Confirmed' ? bStatus : 'Cancelled' } </td>
    </tr>`;
    settrvlsInfo(tInfo, htc1, htc2, i+1, bStatus, resData, reqBody, payType);
  } else {
    const htc3 = `</tbody>
    </table>
    </td>
    </tr>
    </tbody>
    </table>
    </td>
    </tr>
    <tr>
    <td>
    <table width="100%" border="0" cellspacing="0" cellpadding="9" style="font-family: 'Montserrat', sans-serif;font-size:14px;color:#666666;text-align:left">
    <tbody>
    <tr>
    <td bgcolor="#1a90ec" style="border:1px solid #e9e9e9; color: #fff;"><strong>Trip Details</strong></td>
    </tr>
    <tr>
    <td valign="top">
    <table style="border-collapse:collapse;border-spacing:0;width:700px;font-family: 'Montserrat', sans-serif;font-size:12px;color:#666666;text-align:left">
    <tbody>
    <tr style="border-bottom:1px solid #d7d7d7; background-color: #d7d7d7;">
    <th style="text-align:left"></th>
    <th style="text-align:left"><strong>Depart</strong></th>
    <th style="text-align:left"><strong>Arrive</strong></th>
    <th style="text-align:left"><strong>Flight Details </strong></th>
    </tr>`
    let htc4 = '';
    setFlightDetails(0, resData,  resData.routeInfos, htc1, htc2, htc3, htc4, bStatus, reqBody, payType); 
  }
}

const setFlightDetails = (i, resData, routeInfos, htc1, htc2, htc3, htc4, bStatus, reqBody, payType) => {
  if (i < routeInfos.length) {
    const fdata = routeInfos[i];
    const scnd =  resData.seatInfo.length > 0 ? resData.seatInfo.filter(item => item.airline == fdata.code && item.flightNum == fdata.fNum &&  item.origin == fdata.fcaCode &&  item.destination == fdata.tcaCode ) : [];
    const seats = scnd.length > 0 ? scnd[0].selectedSeatsNames : '';
    const cabin = fdata.cabin ? [...new Set(fdata.cabin.split(','))] : [];
      let path = `${config.ailPathDomain}/imgs/airlines/${fdata.code}.png`
      var request = new XMLHttpRequest();
      request.open("GET", path, true);
      request.send();
      request.onload = function() {
        status = request.status;
        if (request.status == 200) {
          path = path;
        } else {
          path = `${config.ailPathDomain}/imgs/airlines/airline.png`
        } 
        htc4 = htc4 + `
              <tr>
              <td colspan="2" height="15"></td>
              </tr>
              <tr style="border-bottom:1px solid #d7d7d7">
              <td align="center">
                <img src="${path}" width="50" height="25" vspace="0" hspace="0" align="absmiddle" class="CToWUd" data-bit="iit"><br>
                ${fdata.name}<br />
                <br>${fdata.code}-${fdata.fNum}<br>
              </td>
              <td style="font-size:13px">
                <p><strong> ${fdata.fca} (${fdata.fcaCode})</strong><br>${moment(fdata.dDtStr).format('ddd, MMM DD, YYYY')}<font color="#cecece">|</font>${moment(fdata.dDtStr).format('h:mm')}</p>
                <!--<p>${fdata.tca} (${fdata.tcaCode}) <br><font color="#999999">Airport, </font></p> -->
              </td>
              <td style="font-size:13px">
                <p><strong>${fdata.tca} (${fdata.tcaCode})</strong><br>${moment(fdata.aDtStr).format('ddd, MMM DD, YYYY')}<font color="#cecece">|</font>${moment(fdata.aDtStr).format('h:mm')}</p>
                <!--<p>Amausi<br><font color="#999999">Airport , T-2</font></p> -->
              </td>
              <td style="font-size:13px">Airline PNR <strong style="color:#333333">${fdata.pnrNum ? fdata.pnrNum : ''}</strong><br><font style="font-size:12px"><font color="#999999">Duration:</font> ${Math.floor((parseInt(fdata.duration)) / 60)}h  ${(parseInt(fdata.duration) % 60)}m</font><br>
                <font color="#999999">${cabin.map(item => item)}</font>
                <br>
                ${seats.length > 0 ? `<font color="#999999">Seat No: ${seats}</font>` :  `<span></span>`}
                <br>
              </td>
              </tr>`;
  
    setFlightDetails(i+1, resData, routeInfos, htc1, htc2, htc3, htc4, bStatus, reqBody, payType);
  };
  } else {
   const htc5 = `
   </tbody>
   </table>
   </td>
   </tr>
   <tr>
   <td align="center" style="color:#f00">
   </td>
   </tr>
   
   </tbody>
   </table>
   </td>
   </tr>
   <tr>
   <td>
   <table width="100%" border="0" cellspacing="0" cellpadding="9" style="font-family: 'Montserrat', sans-serif;font-size:14px;color:#666666;text-align:left">
   <tbody>
   <tr>
   <td bgcolor="#1a90ec" style="border:1px solid #e9e9e9; color: #fff;"><strong>Payment Details</strong></td>
   </tr>
   <tr>
   <td valign="top" style="border-bottom:1px solid #e9e9e9">
   <table width="100%" border="0" cellspacing="0" cellpadding="0" style="font-family: 'Montserrat', sans-serif;font-size:13px;color:#333333;line-height:25px">
   <tbody>
   <tr>
   <td width="140">Total Fare</td>
   <td align="right"><span>${resData.cSymbol}</span> ${resData.bAmt}</td>
   </tr>
   </tbody>
   </table>
   </td>
   </tr>
   <tr>
   <td valign="top">
   <table width="100%" border="0" cellspacing="0" cellpadding="0" style="font-family: 'Montserrat', sans-serif;font-size:13px;color:#333333">
   <tbody>
   <tr>
   <td width="205">Net paid<br><font style="font-size:12px" color="#888888">Payment Mode: CreditCard</font></td>
   <td align="right"><font style="font-size:16px" color="#333333"><strong><span>${resData.cSymbol}</span>
   ${resData.bAmt}
      </strong></font>
   </td>
   </tr>
   </tbody>
   </table>
   </td>
   </tr>
   </tbody>
   </table>
   </td>
   </tr>
   <tr>
   <td height="18"></td>
   </tr>
   
   </tbody>
   </table>
   </td>
   </tr>
   <tr>
   <td colspan="3">
   <table width="100%" border="0" cellspacing="10" cellpadding="10" style="font-family: 'Montserrat', sans-serif;font-size:13px;color:#333333;">
   <tbody>
   <tr bgcolor="#0067B4" style="border-bottom: 1px solid #E3E3E3;">
   <td align="left" style="vertical-align: middle;">
      <p style="margin-bottom: 3px;"><font style="font-size:12px" color="#fff">IndiFly365 Support</font></p>
      <p><font style="color:#fff"><strong>+1 980-423-1332</strong></font></p>
   </td>
   <td align="right" style="justify-content: space-around;">
    <a href="https://www.facebook.com/Indifly365/" style="text-decoration: none; outline: none" target="_blank" rel="noreferrer"><img src="${config.ailPathDomain}/imgs/social/inf365-fb.png" width="32" height="32"></a>
      <a href="https://www.instagram.com/indifly_365/" style="text-decoration: none; outline: none" target="_blank" rel="noreferrer"><img src="${config.ailPathDomain}/imgs/social/inf365-insta.png" width="32" height="32"></a>
      <a href="https://www.linkedin.com/company/indifly365/" style="text-decoration: none; outline: none" target="_blank" rel="noreferrer"><img src="${config.ailPathDomain}/imgs/social/inf365-linkedin.png" width="32" height="32"></a>
      <a href="https://www.youtube.com/@IndiFly365/" style="text-decoration: none; outline: none" target="_blank" rel="noreferrer"><img src="${config.ailPathDomain}/imgs/social/inf365-youtube.png" width="32" height="32"></a></td>
  </tr>
    <tr bgcolor="#0067b4">
    <td align="left" style="vertical-align: middle;" colspan="2">
    <p style="margin-bottom: 3px;"><font style="font-size:12px" color="#fff">
    Note: Please do not reply to this e-mail. This was sent from an automated mail service that cannot accept 
    incoming e-mails. To receive communication from indifly365.com, please add support@indifly365.com to your 
    contact list and address book.
    </font></p>
    </td>
    </tr>
    </tbody>
    </table>
    </td>
    </tr>
    </tbody>
    </table>
    </td>
    </tr>
    </tbody>
    </table>
    </td>
    </tr>
    </tbody>
    </table>
    <!--[if mso]>
    </div>
    <![endif]-->
    <!--[if IE]>
    </div>
    <![endif]-->
    </body>
    </html>`; 
    const hted =
    `<tr>
      <td>
        <table width="100%" border="0" cellspacing="0" cellpadding="9" style="font-family: 'Montserrat', sans-serif;font-size:14px;color:#666666;text-align:left">
          <tbody>
            <tr>
              <td bgcolor="#1a90ec" style="border:1px solid #e9e9e9; color: #fff;"><strong>Employee Details</strong></td>
            </tr>
            <tr>
              <td>
                <table style="border-collapse:collapse;border-spacing:0;width:700px;font-family: 'Montserrat', sans-serif;font-size:12px;color:#666666;text-align:left">
                  <tbody>
                    <tr style="border-bottom:1px solid #d7d7d7; background-color: #d7d7d7;">
                      <th style="text-align:left"><strong>Employee Name</strong></th>
                      <th style="text-align:left"><strong>Employee Code</strong></th>
                      <th style="text-align:left"><strong>Mobile #</strong></th>
                    </tr>
                    <tr>
                      <td colspan="2" height="15"></td>
                    </tr>
                    <tr style="border-bottom:1px solid #d7d7d7">
                      <td width="220px"> ${reqBody.empFirstName + ' ' +reqBody.empLastName}  </td>
                      <td width="145px"> ${reqBody.empCode} </td>
                      <td width="145px"> ${reqBody.emMobcc + ' ' + reqBody.empContact} </td>
                    </tr>
                    <tr>
                      <td colspan="2" height="15"></td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
    ${bStatus == 'Hold' ? `<tr align="center">
      <td style="padding: 25px 20px 0px;">
        <a href="${config.uiDomain}employer/payment/${reqBody.empId}" style="background-color:#0071cc; color:#ffffff; padding:8px 25px; margin-bottom: 10px; border-radius:4px; font-size:14px; text-decoration:none; display:inline-block; text-transform:uppercase; margin-top:10px;">Click here to Pay </a>
      </td>
    </tr>
    <td align="center" class="tablepadding" style="line-height:2px; padding:3px;"><span style="color:#c73e0c" >Note*</span>: This link will expire in 10 minutes.</td>
    ` : ''}
    <tr>
      <td height="30"></td>
    </tr>`;
  const htpd =`<tr>
    <td>
      <table width="100%" border="0" cellspacing="0" cellpadding="9" style="font-family: 'Montserrat', sans-serif;font-size:14px;color:#666666;text-align:left">
        <tbody>
            <tr>
              <td bgcolor="#1a90ec" style="border:1px solid #e9e9e9; color: #fff;"><strong>Passenger Details</strong></td>
            </tr>
            <tr>
              <td>
                  <table style="border-collapse:collapse;border-spacing:0;width:700px;font-family: 'Montserrat', sans-serif;font-size:12px;color:#666666;text-align:left">
                    <tbody>
                        <tr style="border-bottom:1px solid #d7d7d7; background-color: #d7d7d7;">
                          <th style="text-align:left"><strong>Name</strong></th>
                          <th style="text-align:left"><strong>Confirmation</strong></th>
  </tr>`

  const heg1 = `<tbody>
  <tr>
  <td style="font-size:16px" color="#459eab">Dear ${resData.cuName},</td>
  </tr>
  <tr>
  <td height="15"></td>
  </tr>
  <tr>
  <td><strong style="font-size:20px"><font color="#333333">${bStatus === 'Hold' ? `Welcome to Indifly365! Your employee, ${reqBody.empFirstName} flight booking is ${bStatus}.`  : 'Congratulations! Your flight booking is confirmed.'}</font></strong></td>  </tr>
  <tr>
  <td height="13"></td>
  </tr>
  <tr>
  <td>
  </td>
  </tr>
  <tr>
  <td height="13"></td>
  </tr>
  </tbody>`

  const heg2 = `<tbody>
  <tr>
    <td style="font-size:16px" color="#459eab">Dear ${reqBody.name ? reqBody.name : reqBody.contactPerson},</td>
  </tr>
  <tr>
    <td height="15"></td>
  </tr>
  <tr>
    <td><strong style="font-size:20px"><font color="#333333">${bStatus === 'Hold' ? 'Welcome to Indifly365!' : 'Congratulations!'} Your employee, ${reqBody.empFirstName} flight booking is ${bStatus}.</font></strong></td>
  </tr>
  <tr>
    <td height="13"></td>
  </tr>
  <tr>
    <td></td>
  </tr>
  <tr>
    <td height="13"></td>
  </tr>
</tbody>`;

  const htdl = `</table>
  </td>
  <td width="12"><img src="https://ci5.googleusercontent.com/proxy/x7JKdfRdOMjO2PGj-ztckZwJTwUX3aYVMGcReMk3oK9gDeJgVI2LZTefOdeYL4Fpvv3-RxNLYfaWEsvHo9pQ83JZFeXHRShsdK_Icgkw6CLoAAsbvUMRMXpPsQ=s0-d-e1-ft#https://img.https://indifly365.com//content/air-pay-book-service/css/images/spacer.gif" width="8" height="1" vspace="0" hspace="0" align="left" class="CToWUd" data-bit="iit"></td>
  </tr>
  </tbody>
  </table>
  </td>
  </tr>
  <tr>
  <td width="10"></td>
  <td colspan="2">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="font-family: 'Montserrat', sans-serif;font-size:14px;color:#666766; line-height: 25px;">
  <tbody>
  <tr>
  <td style="font-size:16px"><strong> ${resData.cuName} </strong></td>
  <td style="font-size:16px"><strong>Booking ID: ${resData.bookingId} </strong></td>
  </tr>
  <tr>
  <td style="font-size:16px">Mobile No: <font color="#333">${resData.buContact}</font></td>
  <td style="font-size:16px">Email: <font color="#333">${resData.buEmail}</font></td>
  </tr>
  <tr>
  <td style="font-size:16px">Booked on: <font color="#333">${moment(resData.cDtStr).format('ddd, MMM DD, YYYY')}</font></td>
  <td style="font-size:16px">Status: <font color="#333">${bStatus == 'Confirmed' ? bStatus : bStatus == 'Hold' ? 'Hold' : 'Cancelled'}</font></td>
  </tr>
  </tbody>
  </table>
  </td>
  </tr>
  <!-- <tr>
  <td colspan="3" height="17">.</td>
  </tr> -->
  <tr>
  <td width="10"><img src="https://ci5.googleusercontent.com/proxy/x7JKdfRdOMjO2PGj-ztckZwJTwUX3aYVMGcReMk3oK9gDeJgVI2LZTefOdeYL4Fpvv3-RxNLYfaWEsvHo9pQ83JZFeXHRShsdK_Icgkw6CLoAAsbvUMRMXpPsQ=s0-d-e1-ft#https://img.https://indifly365.com//content/air-pay-book-service/css/images/spacer.gif" width="8" height="1" vspace="0" hspace="0" align="left" class="CToWUd" data-bit="iit"></td>
  <td width="600">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="text-align:left;font-family: 'Montserrat', sans-serif;font-size:16px;color:#666666">
  <tbody>
  <tr>
  <td height="10"></td>
  </tr>
  <tr>
  <td>
  <div></div>
  </td>
  </tr>
  <tr>
  <td height="30"></td>
  </tr>`
  const mailHtmlContent2 = htc1 + heg1 + htdl + htpd + htc2 + htc3 + htc4 + htc5;
  const mailHtmlContent1 = htc1 + heg2 + htdl + hted + htpd + htc2 + htc3 + htc4 + htc5;
  const custEmail = reqBody.email ? reqBody.email : resData.eEmail;
  const empEmail = reqBody.email ? reqBody.email : reqBody.empMail;
  if (reqBody.sendLink) {
    sendBookingMail(empEmail, mailHtmlContent1, bStatus)
  } else if (reqBody.isEmp) {
    const eEmail = resData.eEmail;
    sendBookingMail(empEmail, mailHtmlContent1, bStatus);
    sendBookingMail(eEmail, mailHtmlContent2, bStatus);
  } else {
    sendBookingMail(custEmail, mailHtmlContent2, bStatus);
  }
}
}

const sendBookingMail = (email, mailHtmlContent, bStatus) => {
  sendEmail.sendEMail(email, `IndiFly365-FlightBooking-${bStatus}`, `${mailHtmlContent}`, resobj => {});
}
