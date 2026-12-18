(function(){
  if(location.hash==='#admin'){ location.replace('admin.html'); return; }
  var a=document.createElement('a');
  a.href='admin.html'; a.textContent='MADINA TOMTOM';
  a.style.cssText='position:fixed;right:14px;bottom:14px;z-index:99999;background:#f5b301;color:#10233f;padding:12px 20px;border-radius:999px;font-family:sans-serif;font-weight:800;font-size:15px;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.35)';
  document.body.appendChild(a);
  var cfg={apiKey:"AIzaSyCumw2K1oPk5xUJcFKcMdWodgekDZfio0M",authDomain:"madina-tomtom.firebaseapp.com",projectId:"madina-tomtom",storageBucket:"madina-tomtom.firebasestorage.app",messagingSenderId:"862017071173",appId:"1:862017071173:web:f5b7b77aeeb1f0042e1b2c"};
  function load(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;document.head.appendChild(s);}
  load('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',function(){
    load('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js',function(){
      try{
        if(!firebase.apps.length) firebase.initializeApp(cfg);
        var db=firebase.firestore();
        var v=function(id){var e=document.getElementById(id);return e?e.value.trim():''};
        var save=function(type,name,phone,message){
          if(!name&&!phone) return;
          db.collection('submissions').add({type:type,name:name,phone:phone,message:message,
            createdAt:firebase.firestore.FieldValue.serverTimestamp()}).catch(function(){});
        };
        var sb=document.createElement('button');
        sb.textContent='আবেদনের অবস্থা দেখুন';
        sb.style.cssText='position:fixed;left:14px;bottom:14px;z-index:99999;background:#1b7a3d;color:#fff;border:0;border-radius:999px;padding:12px 16px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.25)';
        sb.onclick=function(){
          var ph=prompt('আবেদনে দেওয়া মোবাইল নম্বরটি লিখুন');if(!ph)return;
          ph=String(ph).replace(/\D/g,'');
          db.collection('content').doc('status_'+ph).get().then(function(doc){
            if(!doc.exists){alert('আপনার আবেদন এখনো অনুমোদনের অপেক্ষায় আছে।');return}
            var d=doc.data();
            alert(d.status==='approved'?'অভিনন্দন! আপনার আবেদন অনুমোদিত হয়েছে।':(d.status==='rejected'?'দুঃখিত, আপনার আবেদন বাতিল করা হয়েছে।':'আপনার আবেদন এখনো অনুমোদনের অপেক্ষায় আছে।'));
          }).catch(function(){alert('এখন দেখা যাচ্ছে না, একটু পরে আবার চেষ্টা করুন।')});
        };
        document.body.appendChild(sb);
        var so=document.getElementById('sendOtp');
        if(so) so.addEventListener('click',function(){save('যাত্রী রেজিস্ট্রেশন',v('passName'),v('passMobile'),'স্ট্যান্ড: '+(document.getElementById('passUnion')?document.getElementById('passUnion').selectedOptions[0].text:''));});
        var drv=document.getElementById('submitDriverReg');
        if(drv) drv.addEventListener('click',function(){
          var stand=document.getElementById('drvStand');
          var msg='স্ট্যান্ড: '+(stand&&stand.selectedOptions[0]?stand.selectedOptions[0].text:'')
            +' | গাড়ি: '+v('drvVehicle')+' | রঙ: '+v('drvColor')+' | আসন: '+v('drvSeats')
            +' | পরিচয়পত্র: '+v('drvNid')+' | লাইসেন্স: '+v('drvLicense');
          save('চালক রেজিস্ট্রেশন',v('drvName'),v('drvMobile'),msg);
        });
      }catch(e){}
    });
  });
})();
