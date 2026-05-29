var bForcepc = fGetQuery("dv") == "pc";
var cate_id = $("#cate_id").val();
var info_id = $("#info_id").val();
var site_lang = $("#site_lang").val();
var lang = '';
function fBrowserRedirect() {
    var sUserAgent = navigator.userAgent.toLowerCase();
    var bIsIpad = sUserAgent.match(/ipad/i) == "ipad";
    var bIsIphoneOs = sUserAgent.match(/iphone os/i) == "iphone os";
    var bIsMidp = sUserAgent.match(/midp/i) == "midp";
    var bIsUc7 = sUserAgent.match(/rv:1.2.3.4/i) == "rv:1.2.3.4";
    var bIsUc = sUserAgent.match(/ucweb/i) == "ucweb";
    var bIsAndroid = sUserAgent.match(/android/i) == "android";
    var bIsCE = sUserAgent.match(/windows ce/i) == "windows ce";
    var bIsWM = sUserAgent.match(/windows mobile/i) == "windows mobile";

    if(site_lang){
        lang = '?lang='+site_lang
    }
    var url = "/m.html" + lang
    if (info_id) {
        url = '/m/show/' + info_id + '.html' + lang;
    }
    if (!info_id && cate_id) {
        url = '/m/list/' + cate_id + '.html' + lang;
    }
    if (bIsIpad) {
        var sUrl = location.href;
        if (!bForcepc) {
            window.location.href = url;
        }
    }
    if (bIsIphoneOs || bIsAndroid) {
        var sUrl = location.href;
        if (!bForcepc) {
            window.location.href = url;
        }
    }
    if (bIsMidp || bIsUc7 || bIsUc || bIsCE || bIsWM) {
        var sUrl = location.href;
        if (!bForcepc) {
            window.location.href = url;
        }
    }
}
function fGetQuery(name) {
    var sUrl = window.location.search.substr(1);
    var r = sUrl.match(new RegExp("(^|&)" + name + "=([^&]*)(&|$)"));
    return (r == null ? null : unescape(r[2]));
}
function fShowVerBlock() {
    if (bForcepc) {
        document.getElementById("dv_block").style.display = "block";
    }
    else {
        document.getElementById("ad_block").style.display = "block";
    }
}
fBrowserRedirect();