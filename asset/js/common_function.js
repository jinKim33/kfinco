// 2025년 리뉴얼 이전에 구성된 스크립트 이관

/*********************************************************************************
 함수명	:	commChkNum
 기  능	:	숫자 string을 입력받아 지정된 문자를 제거하고 숫자열만 return
 인  수	:	srcString - check 할 string
 rmvChar	  - 제거해야할 문자
 리턴값	:	숫자 String/ 문자일경우 false return
 **********************************************************************************/
function commChkNum(srcString, rmvChar) {
  var accIndex = 0;
  var accLength = srcString.length;
  var rmvCode = rmvChar.charCodeAt(0);
  var rtnString = "";

  while (accIndex < accLength) {
    var varChar = srcString.substring(accIndex, accIndex + 1);
    var varCode = varChar.charCodeAt(0);

    if (varCode != rmvCode) {
      if (varCode < 48 || varCode > 57) {
        return false;
      } else {
        rtnString = rtnString + varChar;
      }
    }

    accIndex++;
  }

  return rtnString;
}

/*********************************************************************************
 함수명	:	commChkNum2
 기  능	:	숫자 string을 입력받아 숫자 이외의 문자를 제거하고 숫자열만 return
 인  수	:	srcString - check 할 string
 리턴값	:	숫자 String/ 문자일경우 false return
 **********************************************************************************/
function commChkNum2(srcString) {
  var accIndex = 0;
  var accLength = srcString.length;
  var rtnString = "";
  var varMinus = "";

  if (srcString.substring(0, 1) == "-") {
    varMinus = "Y";
    srcString = srcString.substring(1, accLength);
    accLength = srcString.length;
  }
  while (accIndex < accLength) {
    var varChar = srcString.substring(accIndex, accIndex + 1);
    var varCode = varChar.charCodeAt(0);

    if (varCode < 48 || varCode > 57) {
    } else {
      rtnString = rtnString + varChar;
    }

    accIndex++;
  }

  if (rtnString.length == 0) {
    return "0";
  } else {
    if (varMinus == "Y") {
      rtnString = "-" + rtnString;
    }

    return rtnString;
  }
}

/*********************************************************************************
 함수명 : commChkDate
 기  능 : 일자를 체크하는 Function
 인  수 : srcDate  - 체크하고자 하는 일자 (Mask 포함 가능 - 8자리 또는 10자리)
 리턴값 : true/ false
 **********************************************************************************/
function commChkDate(srcDate) {
  var varLength;
  var varYear;
  var varMonth;
  var varDay;
  var varDate;
  var intDate;

  varDate = commChkNum2(srcDate);
  varLength = varDate.length;

  if (varLength == 8) {
    varYear = varDate.substring(0, 4);
    varMonth = varDate.substring(4, 6);
    varDay = varDate.substring(6, 8);
  } else {
    return false;
  }

  varDate = varYear + varMonth + varDay;

  intDate = parseFloat(varDate);

  varDay = intDate % 100;
  varMonth = ((intDate - varDay) / 100) % 100;
  varYear = (intDate - varMonth * 100 - varDay) / 10000;

  if (varMonth > 12 || varMonth == 0) {
    return false;
  }
  if (
    varMonth == 01 ||
    varMonth == 03 ||
    varMonth == 05 ||
    varMonth == 07 ||
    varMonth == 08 ||
    varMonth == 10 ||
    varMonth == 12
  ) {
    if (varDay > 31 || varDay == 0) {
      return false;
    } else {
    }
  } else {
    if (varMonth == 02) {
      if ((varYear % 4 == 0 && varYear % 100 != 0) || varYear % 400 == 0) {
        if (varDay > 29 || varDay == 0) {
          return false;
        } else {
        }
      } else {
        if (varDay > 28 || varDay == 0) {
          return false;
        } else {
        }
      }
    } else {
      if (varDay > 30 || varDay == 0) {
        return false;
      } else {
      }
    }
  }

  return true;
}
