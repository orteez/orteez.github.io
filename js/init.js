jQuery(document).ready(function ($) {

   var url = "https://brbd7zmy67.execute-api.us-west-1.amazonaws.com/default/ResumeCounterPython";

   fetch(url, {
      mode: 'cors',
      method: 'get',
      headers: {
         "Accept": "application/json",
      },
   })
      .then(resp => resp.json())
      .then(data => document.getElementById("resume-counter").innerHTML = data.websiteCounter + " people have visited this page! Cool!")
      .catch(err => console.log(err))

   close = document.getElementById("closeCounter");
   close.addEventListener('click', function () {
      counter = document.getElementById("resume-counter");
      counter.style.display = 'none';
   }, false);

   setTimeout(function () {
      $('h1.responsive-headline').fitText(1, { minFontSize: '40px', maxFontSize: '90px' });
   }, 100);

});