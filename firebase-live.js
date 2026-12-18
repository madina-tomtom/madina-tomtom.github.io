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
        var mkBtn=function(text,bottom,bg,fn){
          var b=document.createElement('button');b.textContent=text;
          b.style.cssText='position:fixed;left:14px;bottom:'+bottom+'px;z-index:99999;background:'+bg+';color:#fff;border:0;border-radius:999px;padding:12px 16px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.25)';
          b.onclick=fn;document.body.appendChild(b);return b;
        };
        mkBtn('অনুমোদিত চালক',66,'#10233f',function(){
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
        });
        mkBtn('রাইড বুকিং',118,'#c62828',function(){
          var inp='style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #ccd6ea;border-radius:12px;margin:6px 0 12px;font-size:16px"';
          var ov=modal('রাইড বুকিং',
            '<label>আপনার নাম</label><input id="rbName" '+inp+'>'
            +'<label>মোবাইল নম্বর</label><input id="rbMobile" type="tel" '+inp+'>'
            +'<label>কোথা থেকে</label><input id="rbFrom" '+inp+'>'
            +'<label>কোথায় যাবেন</label><input id="rbTo" '+inp+'>'
            +'<label>কখন (তারিখ ও সময়)</label><input id="rbWhen" '+inp+' placeholder="যেমন: আজ বিকাল ৫টা">'
            +'<button id="rbSend" style="width:100%;background:#1b7a3d;color:#fff;border:0;border-radius:999px;padding:14px;font-weight:800;font-size:16px">বুকিং পাঠান</button>');
          ov.querySelector('#rbSend').onclick=function(){
            var g=function(id){return ov.querySelector('#'+id).value.trim()};
            if(!g('rbName')||!g('rbMobile')||!g('rbFrom')||!g('rbTo')){alert('নাম, মোবাইল, কোথা থেকে আর কোথায় যাবেন — এগুলো লিখুন।');return}
            db.collection('submissions').add({type:'রাইড বুকিং',name:g('rbName'),phone:g('rbMobile'),
              message:'কোথা থেকে: '+g('rbFrom')+' | কোথায়: '+g('rbTo')+' | কখন: '+g('rbWhen'),
              createdAt:firebase.firestore.FieldValue.serverTimestamp()})
              .then(function(){ov.querySelector('#mtBody').innerHTML='<p style="font-size:17px"><strong>বুকিং পাঠানো হয়েছে।</strong></p><p>অ্যাডমিন দেখে আপনার মোবাইলে যোগাযোগ করবে।</p>'})
              .catch(function(){alert('পাঠানো হয়নি, আবার চেষ্টা করুন।')});
          };
        });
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
