(()=>{
  'use strict';
  const form=document.querySelector('#partner-form');
  if(!form)return;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const value=name=>String(data.get(name)||'').trim();
    const subject='Aanmelding distributiepartner — '+value('bedrijf');
    const body=[
      'Beste team van Olijvenparadijs,','',
      'Graag bespreek ik de mogelijkheden van het Preferred Partner Program.','',
      'Bedrijfsnaam: '+value('bedrijf'),
      'Contactpersoon: '+value('naam'),
      'KvK-nummer: '+value('kvk'),
      'Bedrijfswebsite: '+(value('website')||'Niet opgegeven'),
      'Zakelijk e-mailadres: '+value('email'),
      'Telefoonnummer: '+value('telefoon'),
      'Type onderneming: '+value('type'),
      'Regio / landen: '+(value('regio')||'Niet opgegeven'),
      'Aantal zakelijke klanten: '+value('klanten'),
      'Interesse: '+(data.getAll('interesse').join(', ')||'Nog te bespreken'),
      '',value('bericht'),'','Met vriendelijke groet,',value('naam')
    ].join('\n');
    document.querySelector('#partner-email').href='mailto:olijvenparadijs@outlook.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    const params=new URLSearchParams({to:'olijvenparadijs@outlook.com',subject,body});
    document.querySelector('#partner-outlook').href='https://outlook.live.com/mail/0/deeplink/compose?'+params;
    const result=document.querySelector('#partner-result');
    result.hidden=false;
    result.focus({preventScroll:true});
    result.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  });
})();
