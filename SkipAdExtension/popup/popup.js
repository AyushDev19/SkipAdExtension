document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("skipAdsButton").addEventListener("click", function () {
      chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        chrome.tabs.executeScript(tabs[0].id, { code: "document.querySelector('.html5-main-video').currentTime = document.querySelector('.html5-main-video').duration;" });
      });
    });
  });
  