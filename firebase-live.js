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
            createdAt:firebase.firestore.FieldValue.serverTimestamp()}).catch(function(){alert('আবেদন জমা হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।')});
        };
        var openStatus=function(){
          var ph=prompt('আবেদনে দেওয়া মোবাইল নম্বরটি লিখুন');if(!ph)return;
          ph=String(ph).replace(/\D/g,'');
          db.collection('content').doc('status_'+ph).get().then(function(doc){
            if(!doc.exists){alert('আপনার আবেদন এখনো অনুমোদনের অপেক্ষায় আছে।');return}
            var d=doc.data();
            alert(d.status==='approved'?'অভিনন্দন! আপনার আবেদন অনুমোদিত হয়েছে।':(d.status==='rejected'?'দুঃখিত, আপনার আবেদন বাতিল করা হয়েছে।':'আপনার আবেদন এখনো অনুমোদনের অপেক্ষায় আছে।'));
          }).catch(function(){alert('এখন দেখা যাচ্ছে না, একটু পরে আবার চেষ্টা করুন।')});
        };

        var esc2=function(t){return String(t||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
        var modal=function(title,bodyHtml){
          var ov=document.createElement('div');
          ov.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center';
          ov.innerHTML='<div style="background:#fff;color:#10233f;width:100%;max-width:520px;max-height:85vh;overflow:auto;border-radius:18px 18px 0 0;padding:20px;font-family:sans-serif">'
            +'<div style="display:flex;justify-content:space-between;align-items:center"><strong style="font-size:19px">'+title+'</strong>'
            +'<button id="mtClose" style="border:0;background:#eef2fa;border-radius:999px;padding:8px 14px;font-weight:700">বন্ধ করুন</button></div>'
            +'<div id="mtBody" style="margin-top:12px">'+bodyHtml+'</div></div>';
          document.body.appendChild(ov);
          ov.querySelector('#mtClose').onclick=function(){ov.remove()};
          ov.onclick=function(e){if(e.target===ov)ov.remove()};
          return ov;
        };
        var openDrivers=function(){
          var ov=modal('অনুমোদিত চালক','<p>লোড হচ্ছে…</p>');
          db.collection('content').get().then(function(snap){
            var h='';
            snap.forEach(function(doc){
              if(doc.id.indexOf('driver_')!==0)return;
              var d=doc.data(),ph=String(d.phone||'').replace(/\D/g,'');
              h+='<div style="border:1px solid #e6ebf5;border-radius:14px;padding:14px;margin:10px 0">'
                +'<strong style="font-size:17px">'+esc2(d.name)+'</strong>'
                +'<p style="margin:6px 0">'+esc2(d.message)+'</p>'
                +'<a href="tel:'+esc2(d.phone)+'" style="display:inline-block;background:#1b7a3d;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:700;margin-right:8px">কল করুন</a>'
                +'<a target="_blank" href="https://wa.me/'+ph+'" style="display:inline-block;background:#eef2fa;color:#10233f;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:700">WhatsApp</a></div>';
            });
            ov.querySelector('#mtBody').innerHTML=h||'<p>এখনো কোনো অনুমোদিত চালক নেই।</p>';
          }).catch(function(){ov.querySelector('#mtBody').innerHTML='<p>এখন দেখা যাচ্ছে না, একটু পরে আবার চেষ্টা করুন।</p>'});
        };
        var FALLBACK_STANDS=["শাহগলী বাজার","ঘাটের বাজার","লক্ষিবাজার","রাধার বাজার","রঘুরাশি বাজার","মাদ্রাসা বাজার","মাছুম বাজার","মইয়াখালী বাজার","ভিঙ্গের বাজার","বীরশ্রী ইউনিয়ন বাজার","টুকের বাজার","বরইতল পয়েন্ট","আটগ্রাম স্টেশন বাজার","আটগ্রাম বাজার","বৈরাগী বাজার","চৌধুরী বাজার","রতনগঞ্জ বাজার","আটগ্রাম বাস স্টেশন","গোটারগ্রাম পয়েন্ট","দরগাবাহারপুর","নানদিশ্রি","ভুইয়ার বাজার","ঈদগাহ বাজার","লেংড়ার দোকান","বাবুর বাজার","থানাবাজার","পল্লীশ্রী বাজার","ঘেচুয়া টম টম ষ্টেশন","বিলপার রাস্তার মুখ","ইলাবাজ","ইলাবাজ টম টম ষ্টেসন","বিলোপার ব্রিজ","শষ্যকুড়ি","খারিজা","টিলারগ্রাম","গন্ডারগড়","মির্জারচক","কামালগঞ্জ বাজার","গঙ্গাজল বাজার","সোনাসার বাজার","শরীফগঞ্জ বাজার","বারঠাকুরী বাজার","নয়াবাজার","উত্তর কুল","চুকের বাজার","বারোঠাকুরি","আমলশিদ","গণিপুর শাহী ঈদগাহ্","কদুর বাজার","হযরত শীতলং শাহ এর মাযার","বরজানের সেতু","কাজীরপাড়া","পুকরা","হাসিতলা","দৌলতপুর","গর্দিশপুর","ইউপি বাজার","মুন্সিবাজার","হাজীগঞ্জ বাজার","চেংগের বাজার","কলাকুটা","চেকপোস্ট বাজার","হানিগ্রাম ব্রিজ","লক্ষীরায়েরচক","ছালেহপুর","নগরকান্দি","হাতিঢহর","শাহজালালপুর","কালীগঞ্জ বাজার","ভাবনের সড়ক","মরিচা যাত্রী চাউনি","মাতারগ্রাম","রসুলপুর","সুরানন্দপুর","কসকনকপুর গাজীরমোকাম","মৌলভীচক গাড়ি স্টেশন","আইয়র","নুরপুর","উয়াশার","জিয়াপুর"];
        var standNames=function(){
          // পেজের ভাড়া-হিসাবের স্ট্যান্ড তালিকা থেকেই নেওয়া, যাতে দুই জায়গায় একই নাম থাকে
          var ids=['fromStand','toStand','drvStand','passUnion'];
          for(var i=0;i<ids.length;i++){
            var sel=document.getElementById(ids[i]);
            if(sel&&sel.options&&sel.options.length>1){
              var seen={},out=[];
              for(var j=0;j<sel.options.length;j++){
                var t=(sel.options[j].textContent||'').trim();
                if(t&&!seen[t]){seen[t]=1;out.push(t)}
              }
              if(out.length>1)return out;
            }
          }
          return FALLBACK_STANDS;
        };
        var openBooking=function(){
          var inp='style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ccd6ea;border-radius:12px;margin:6px 0 12px;font-size:16px"';
          var selInp='style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ccd6ea;border-radius:12px;margin:6px 0 12px;font-size:16px;background:#fff;color:#10233f"';
          var opts='<option value="">স্ট্যান্ড বাছুন</option>'+standNames().map(function(n){
            return '<option value="'+esc2(n)+'">'+esc2(n)+'</option>';
          }).join('');
          var ov=modal('রাইড বুকিং',
            '<label>আপনার নাম</label><input id="rbName" '+inp+'>'
            +'<label>মোবাইল নম্বর</label><input id="rbMobile" type="tel" '+inp+'>'
            +'<label>কোথা থেকে</label><select id="rbFrom" '+selInp+'>'+opts+'</select>'
            +'<label>কোথায় যাবেন</label><select id="rbTo" '+selInp+'>'+opts+'</select>'
            +'<label>কখন (তারিখ ও সময়)</label><input id="rbWhen" '+inp+' placeholder="যেমন: আজ বিকাল ৫টা">'
            +'<button id="rbSend" style="width:100%;background:#1b7a3d;color:#fff;border:0;border-radius:999px;padding:14px;font-weight:800;font-size:16px">বুকিং পাঠান</button>');
          ov.querySelector('#rbSend').onclick=function(){
            var g=function(id){return ov.querySelector('#'+id).value.trim()};
            if(!g('rbName')||!g('rbMobile')){alert('নাম আর মোবাইল নম্বর লিখুন।');return}
            if(!g('rbFrom')||!g('rbTo')){alert('কোথা থেকে আর কোথায় যাবেন — স্ট্যান্ড বাছুন।');return}
            db.collection('submissions').add({type:'রাইড বুকিং',name:g('rbName'),phone:g('rbMobile'),
              message:'কোথা থেকে: '+g('rbFrom')+' | কোথায়: '+g('rbTo')+' | কখন: '+g('rbWhen'),
              createdAt:firebase.firestore.FieldValue.serverTimestamp()})
              .then(function(){ov.querySelector('#mtBody').innerHTML='<p style="font-size:17px"><strong>বুকিং পাঠানো হয়েছে।</strong></p><p>অ্যাডমিন দেখে আপনার মোবাইলে যোগাযোগ করবে।</p>'})
              .catch(function(){alert('পাঠানো হয়নি, আবার চেষ্টা করুন।')});
          };
        };
        var inpS='style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ccd6ea;border-radius:12px;margin:6px 0 12px;font-size:16px"';
        var sendForm=function(ov,type,name,phone,message,okHtml){
          db.collection('submissions').add({type:type,name:name,phone:phone,message:message,
            createdAt:firebase.firestore.FieldValue.serverTimestamp()})
            .then(function(){ov.querySelector('#mtBody').innerHTML=okHtml})
            .catch(function(){alert('পাঠানো হয়নি, আবার চেষ্টা করুন।')});
        };
        var openPremium=function(){
          var ov=modal('প্রিমিয়াম চালক',
            '<p>সাধারণ চালক হিসেবে তালিকায় থাকা <strong>সম্পূর্ণ ফ্রি</strong>। প্রিমিয়াম নিলে যাত্রীরা আপনাকে আগে দেখবে:</p>'
            +'<p>⭐ <strong>৳২০০/মাস</strong> — চালক তালিকার উপরে থাকবেন<br>'
            +'👑 <strong>৳৩০০/মাস</strong> — সবার উপরে + বিশেষ চিহ্ন<br>'
            +'🎁 <strong>প্রথম মাস ফ্রি</strong> (পরীক্ষামূলক)</p>'
            +'<label>আপনার নাম</label><input id="pmName" '+inpS+'>'
            +'<label>মোবাইল নম্বর</label><input id="pmMobile" type="tel" '+inpS+'>'
            +'<label>আপনার স্ট্যান্ড</label><input id="pmStand" '+inpS+' placeholder="যেমন: কালিগঞ্জ বাজার">'
            +'<label>কোন প্যাকেজ</label><select id="pmPack" '+inpS+'>'
            +'<option>৳২০০/মাস — তালিকার উপরে</option>'
            +'<option>৳৩০০/মাস — সবার উপরে + বিশেষ চিহ্ন</option></select>'
            +'<button id="pmSend" style="width:100%;background:#f5b301;color:#10233f;border:0;border-radius:999px;padding:14px;font-weight:800;font-size:16px">আবেদন পাঠান</button>');
          ov.querySelector('#pmSend').onclick=function(){
            var g=function(id){return ov.querySelector('#'+id).value.trim()};
            if(!g('pmName')||!g('pmMobile')){alert('নাম আর মোবাইল নম্বর লিখুন।');return}
            sendForm(ov,'প্রিমিয়াম চালক আবেদন',g('pmName'),g('pmMobile'),
              'স্ট্যান্ড: '+g('pmStand')+' | প্যাকেজ: '+g('pmPack'),
              '<p style="font-size:17px"><strong>আবেদন পাঠানো হয়েছে।</strong></p><p>অ্যাডমিন ফোন/WhatsApp করে নিশ্চিত করবে। প্রথম মাস ফ্রি, তারপর বিকাশে টাকা দিলেই প্রিমিয়াম চালু হবে।</p>');
          };
        };
        var openAd=function(){
          var ov=modal('বিজ্ঞাপন দিন',
            '<p>আপনার দোকান/প্রতিষ্ঠানের বিজ্ঞাপন মাদিনা টমটম ওয়েবসাইট ও অ্যাপে দেখান।</p>'
            +'<p>💰 <strong>একদিন ৳১০০ · এক সপ্তাহ ৳৫০০</strong></p>'
            +'<label>প্রতিষ্ঠানের নাম</label><input id="adName" '+inpS+'>'
            +'<label>মোবাইল নম্বর</label><input id="adMobile" type="tel" '+inpS+'>'
            +'<label>উপজেলা</label><input id="adUpazila" '+inpS+' placeholder="যেমন: জকিগঞ্জ">'
            +'<label>কীসের বিজ্ঞাপন দিতে চান</label><textarea id="adWhat" rows="3" '+inpS+'></textarea>'
            +'<button id="adSend" style="width:100%;background:#6a1b9a;color:#fff;border:0;border-radius:999px;padding:14px;font-weight:800;font-size:16px">আবেদন পাঠান</button>');
          ov.querySelector('#adSend').onclick=function(){
            var g=function(id){return ov.querySelector('#'+id).value.trim()};
            if(!g('adName')||!g('adMobile')){alert('প্রতিষ্ঠানের নাম আর মোবাইল নম্বর লিখুন।');return}
            sendForm(ov,'বিজ্ঞাপন আবেদন',g('adName'),g('adMobile'),
              'উপজেলা: '+g('adUpazila')+' | বিজ্ঞাপন: '+g('adWhat'),
              '<p style="font-size:17px"><strong>আবেদন পাঠানো হয়েছে।</strong></p><p>অ্যাডমিন ফোন/WhatsApp করে বিস্তারিত জানাবে। নিশ্চিত হওয়ার পর বিকাশে টাকা দিলেই বিজ্ঞাপন চালু হবে।</p>');
          };
        };
        var menuBtn=document.createElement('button');
        menuBtn.textContent='☰ মেনু';
        menuBtn.style.cssText='position:fixed;left:14px;bottom:14px;z-index:99999;background:#1b7a3d;color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:800;font-size:15px;box-shadow:0 6px 20px rgba(0,0,0,.25)';
        menuBtn.onclick=function(){
          var items=[['🚕 রাইড বুকিং','#c62828',openBooking],['👨‍✈️ অনুমোদিত চালক','#10233f',openDrivers],
            ['⭐ প্রিমিয়াম চালক','#f5b301',openPremium],['📢 বিজ্ঞাপন দিন','#6a1b9a',openAd],
            ['🔎 আবেদনের অবস্থা দেখুন','#1b7a3d',openStatus]];
          var ov=modal('মেনু',items.map(function(it,i){
            return '<button data-mi="'+i+'" style="width:100%;background:'+it[1]+';color:'+(it[1]==='#f5b301'?'#10233f':'#fff')+';border:0;border-radius:999px;padding:14px;font-weight:800;font-size:16px;margin:6px 0">'+it[0]+'</button>';
          }).join(''));
          ov.querySelectorAll('[data-mi]').forEach(function(b){
            b.onclick=function(){ov.remove();items[Number(b.getAttribute('data-mi'))][2]()};
          });
        };
        document.body.appendChild(menuBtn);
        // সবার চোখে পড়া আয়ের কার্ড: পেজের উপরে, মেনু খুলতে হবে না
        var incomeSec=document.createElement('section');
        incomeSec.setAttribute('aria-label','প্রিমিয়াম চালক ও বিজ্ঞাপন');
        incomeSec.style.cssText='display:flex;gap:10px;max-width:980px;margin:16px auto;padding:0 16px;box-sizing:border-box;font-family:sans-serif';
        incomeSec.innerHTML=
          '<div style="flex:1;background:#fff8e1;border:2px solid #f5b301;border-radius:16px;padding:16px;text-align:center">'
          +'<div style="font-size:19px;font-weight:900;color:#10233f">⭐ প্রিমিয়াম চালক</div>'
          +'<p style="margin:8px 0;font-size:15px;color:#10233f">মাসে <strong>৳২০০ থেকে</strong><br>প্রথম মাস ফ্রি</p>'
          +'<button id="mtPremiumCard" style="width:100%;background:#f5b301;color:#10233f;border:0;border-radius:999px;padding:12px;font-weight:800;font-size:15px">আবেদন করুন</button></div>'
          +'<div style="flex:1;background:#f3e5f5;border:2px solid #6a1b9a;border-radius:16px;padding:16px;text-align:center">'
          +'<div style="font-size:19px;font-weight:900;color:#10233f">📢 বিজ্ঞাপন দিন</div>'
          +'<p style="margin:8px 0;font-size:15px;color:#10233f">একদিন <strong>৳১০০</strong> · সপ্তাহে <strong>৳৫০০</strong><br>আপনার দোকানের প্রচার</p>'
          +'<button id="mtAdCard" style="width:100%;background:#6a1b9a;color:#fff;border:0;border-radius:999px;padding:12px;font-weight:800;font-size:15px">আবেদন করুন</button></div>';
        var mainEl=document.querySelector('main.stage')||document.querySelector('main');
        if(mainEl&&mainEl.parentNode) mainEl.parentNode.insertBefore(incomeSec,mainEl);
        else document.body.insertBefore(incomeSec,document.body.firstChild);
        incomeSec.querySelector('#mtPremiumCard').onclick=openPremium;
        incomeSec.querySelector('#mtAdCard').onclick=openAd;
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
