/* Locally bundled physiotherapy artwork. */
(function(){
  var base='assets/images/';
  var sets={
    hero:['hero-physiotherapy.webp','person-care.webp'],
    doctor:['person-care.webp','person-therapy1.webp'],
    clinic:['person-clinic.webp','person-care.webp'],
    treatment:['person-therapy1.webp','person-care.webp']
  };
  function load(img){
    var list=(sets[img.getAttribute('data-pp')]||sets.clinic).slice();
    var index=0;
    function next(){
      index++;
      if(index<list.length){img.src=base+list[index];}
      else{img.removeEventListener('error',next);img.style.background='#eaf3f9';}
    }
    img.addEventListener('error',next);
    img.src=base+list[0];
  }
  window.PunarjanmaMedia={apply:function(root){(root||document).querySelectorAll('img[data-pp]').forEach(load);},sets:sets,base:base};
})();
