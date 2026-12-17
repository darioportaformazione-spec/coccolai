const P=[
{id:'boss',title:'Il mio responsabile mi mette pressione',icon:'◉',q:[
['Che cosa ti pesa maggiormente nel rapporto con il tuo responsabile?',['Il controllo continuo','Le richieste e gli obiettivi troppo alti','Le critiche o il modo in cui comunica','La poca fiducia e autonomia','Altro']],
['Quando succede, come ti senti?',['Sotto esame','In ansia e in tensione','Arrabbiato o frustrato','Sfiduciato','Mi chiudo e parlo meno']],
['Come reagisci di solito?',['Cerco di dimostrare continuamente quanto lavoro','Mi giustifico','Evito il confronto','Mi adeguo, anche se non sono d’accordo','Provo a parlarne']],
['Quanto sta influenzando il tuo lavoro?',['Poco','Abbastanza','Molto: mi toglie serenità ed energia','Mi condiziona anche fuori dal lavoro']],
['Che cosa vorresti cambiasse per prima cosa?',['Avere più autonomia','Ricevere indicazioni più chiare','Meno controlli e interruzioni','Un confronto più rispettoso','Essere riconosciuto per quello che faccio']],
['Quale piccolo margine di azione dipende da te, anche se il suo modo di gestire non cambia?',null]]},
{id:'no',title:'Ho ricevuto un altro NO',icon:'↘',q:[
['Che cosa ti pesa di più quando ricevi un NO?',['La sensazione di aver perso tempo','Il dubbio di non essere stato convincente','La paura di non raggiungere gli obiettivi','La delusione dopo essermi impegnato','Il ripetersi continuo dei rifiuti']],
['Come reagisci subito dopo?',['Riparto subito con un altro contatto','Ripenso a cosa ho sbagliato','Mi innervosisco','Perdo entusiasmo','Cerco di capire il motivo']],
['Quale pensiero ti passa più spesso per la testa?',['Non sono abbastanza bravo','Il mercato non risponde','Questa proposta non interessa','Non riuscirò a raggiungere il risultato','È solo un NO, posso imparare qualcosa']],
['Quanto un rifiuto condiziona il contatto successivo?',['Per niente','Un po’','Molto: parto già con meno fiducia','Dipende da chi ho davanti']],
['Quando ricevi un NO, che cosa riesci comunque a portare a casa?',['Un’informazione utile','Un motivo concreto del rifiuto','Un possibile momento per risentirci','Niente, chiudo subito','Non sempre riesco a capirlo']],
['Se questo NO non fosse un giudizio su di te, che cosa potresti imparare o fare diversamente al prossimo contatto?',null]]},
{id:'crisi',title:'Sono tutti in crisi',icon:'⌁',q:[
['Che cosa ti raccontano più spesso i clienti?',['Hanno paura del futuro e non vogliono rischiare','Non hanno budget','Preferiscono aspettare tempi migliori','Hanno altre priorità','Non vedono la necessità di investire']],
['Come reagisci quando ti dicono che è un momento difficile?',['Insisto sui vantaggi della proposta','Cerco di rassicurarli','Rimando il discorso','Provo a capire meglio la situazione','Mi scoraggio']],
['Come si conclude di solito il confronto?',['Ascoltano ma non decidono','Dicono di riparlarne più avanti','Rifiutano subito','Emergono bisogni concreti','Non riesco a capire il vero motivo']],
['Quale pensiero ti ritrovi a fare?',['In questo momento nessuno vuole spendere','Non è il momento per proporre','Devo insistere di più','Forse sto parlando con i clienti sbagliati','Ogni situazione è diversa']],
['Come sta cambiando il tuo modo di lavorare?',['Continuo come prima','Insisto di più','Seleziono meno i contatti','Lavoro con meno entusiasmo','Cerco nuove domande e approcci']],
['Se un cliente avesse davvero un bisogno importante, che cosa potresti chiedergli per scoprirlo, senza forzare la vendita?',null]]},
{id:'rinvii',title:'Mi rimandano tutti',icon:'◷',q:[
['Che cosa ti dà più fastidio quando un cliente rimanda?',['Non capisco se è davvero interessato','Non riesco a ottenere una risposta chiara','Continuo a perdere tempo','Non so quando ricontattarlo','Temo di perdere la vendita']],
['Come ti comporti di solito?',['Continuo a ricontattarlo, anche più volte','Aspetto che sia lui a farsi vivo','Propongo una nuova data','Cerco di capire cosa lo blocca','Lascio perdere']],
['Che cosa succede dopo il tuo ricontatto?',['Mi rimanda ancora una volta','Non risponde','Mi dà una data precisa','Apre un nuovo confronto','Dice che non è interessato']],
['Come ti fa sentire questa situazione?',['Frustrato, perché non ottengo una risposta','In sospeso','Infastidito','Preoccupato di perdere l’opportunità','Indifferente']],
['Quanti contatti hai attualmente in questa situazione?',['1','Da 2 a 3','Da 4 a 5','Più di 5','Non li ho conteggiati']],
['Se fosse davvero interessato, troverebbe il tempo: è sempre vero? Che altra spiegazione potrebbe esserci?',null]]},
{id:'energia',title:'Mi sento demotivato e senza energie',icon:'✳',q:[
['Che cosa senti di aver perso in questo periodo?',['La voglia di iniziare la giornata','La fiducia nei risultati','L’entusiasmo nel parlare con i clienti','Il senso di quello che faccio','Le energie mentali']],
['Da quanto tempo ti senti così?',['Da pochi giorni','Da alcune settimane','Da qualche mese','Da molto tempo','Va e viene']],
['Qual è la parte del lavoro che oggi ti pesa di più?',['La pressione degli obiettivi','I continui rifiuti','La gestione dei clienti','Il rapporto con l’azienda o il responsabile','La ripetitività delle giornate']],
['Ci sono momenti in cui ritrovi un po’ di energia?',['Quando un cliente apprezza il mio lavoro','Quando riesco a concludere una vendita','Quando lavoro in autonomia','Quando condivido esperienze con i colleghi','In questo momento faccio fatica a trovarli']],
['Che cosa ti manca maggiormente per stare meglio al lavoro?',['Riconoscimento','Autonomia','Obiettivi più realistici','Relazioni più positive','Un cambiamento o una nuova direzione']],
['Se non dovessi risolvere tutto oggi, quale piccolo cambiamento potrebbe rendere la prossima giornata un po’ più sostenibile?',null]]}
];
const F={
boss:['Non puoi controllare il suo stile. Puoi recuperare il tuo spazio.','Il peso maggiore sembra arrivare dal controllo continuo e dalla sensazione di essere sempre sotto esame.','Quando il controllo è costante, rischi di spendere energie per dimostrare che stai lavorando, invece che per lavorare con lucidità. È comprensibile che questo tolga serenità.','Non devi aspettare che cambi il suo modo di gestire per cominciare a recuperare il tuo modo di lavorare.','Per i prossimi tre giorni, proponi un aggiornamento breve e concordato: attività svolte, risultato e prossimo passo. Poi chiedi di proteggere un blocco di lavoro senza interruzioni.','Non devi dimostrare ogni minuto che stai lavorando. Devi poter lavorare bene.'],
no:['Un NO è una risposta. Non è una definizione di te.','Un rifiuto può deludere, soprattutto quando hai investito tempo ed energie. Ma non racconta da solo il valore della tua capacità commerciale.','Il rischio è portare il peso dell’ultimo rifiuto nel contatto successivo. Così un singolo NO può diventare, nella tua testa, la prova che andrà male anche il prossimo.','Separa il tuo valore, la qualità del tuo approccio e la disponibilità di quel cliente in quel momento. Non sono la stessa cosa.','Al prossimo NO, prima di chiudere, chiedi: “Per capire meglio, qual è il motivo principale per cui oggi preferisce non procedere?”. Ascolta e annota una sola informazione utile.','Non devo evitare tutti i NO. Devo imparare a non farmi definire da ciascuno di loro.'],
crisi:['Il mercato può essere difficile. Non lasciare che decida al posto tuo.','Le preoccupazioni dei clienti possono essere reali. Non serve negarle. Ma non tutte le attività hanno gli stessi bisogni, le stesse priorità e gli stessi tempi.','Quando senti ripetere che “è tutto fermo”, rischi di trasformare alcune esperienze in una previsione generale. E potresti iniziare ogni nuovo confronto con meno fiducia.','Non devi convincere un mercato pessimista. Devi capire se esiste un’esigenza concreta per quel cliente, proprio adesso.','Per tre giorni, non iniziare dai vantaggi della proposta. Parti da: “Capisco il momento. Qual è oggi l’aspetto della vostra attività che avrebbe più bisogno di migliorare?”. Ascolta e costruisci il confronto solo se emerge un bisogno.','Il mercato può essere difficile. Ma il pessimismo degli altri non deve diventare il mio punto di partenza.'],
rinvii:['Il tuo problema non è il rinvio. È l’incertezza.','Dalle tue risposte emerge la fatica di non capire se il cliente sia davvero interessato. Continuare a ricontattarlo può sembrare il modo per non perdere l’opportunità, ma può alimentare frustrazione.','Quando non c’è una risposta chiara, resti mentalmente agganciato a quel contatto. L’energia che investi nel rincorrere un possibile sì rischia di toglierti tempo da chi è pronto a decidere.','Non devi convincere tutti a decidere. Devi capire chi è pronto, chi ha bisogno di tempo e chi non è interessato.','Fai un ultimo contatto chiaro: “Buongiorno, riprendo il nostro contatto per capire se la proposta è ancora di vostro interesse oppure se preferite accantonarla per il momento. Nessun problema in entrambi i casi: mi sarebbe utile solo un’indicazione per organizzare al meglio le mie attività. Grazie!”.','Non ho bisogno che tutti mi dicano sì. Ho bisogno di capire dove vale la pena investire le mie energie.'],
energia:['Forse non ti manca la capacità. Ti manca spazio per recuperare.','Quando la motivazione cala, è facile pensare di dover semplicemente reagire e impegnarsi di più. Ma la stanchezza può essere un segnale da ascoltare, non un difetto da nascondere.','Alcuni aspetti del lavoro potrebbero assorbire più energie di quante te ne restituiscano. Prima di chiederti di dare ancora di più, vale la pena capire che cosa ti sta consumando.','Non devi ritrovare tutta la motivazione in un giorno. Puoi cominciare da una piccola modifica che renda il lavoro un po’ più sostenibile.','Scegli una sola cosa da alleggerire nella prossima giornata: una priorità realistica, un’attività da organizzare meglio o un confronto da chiedere. Se la mancanza di energie persiste anche fuori dal lavoro, parlane con una persona di fiducia o con un professionista.','Non devo pretendere tutto da me oggi. Posso ricominciare da un passo possibile.']
};
let path=null,idx=0,answers=[],rating=0,result=null;
const $=id=>document.getElementById(id),screens=['homeScreen','questionScreen','resultScreen','historyScreen'];
function show(id){screens.forEach(s=>$(s).classList.toggle('hidden',s!==id));window.scrollTo(0,0)}
function drawPaths(){$('paths').innerHTML=P.map((p,i)=>`<button class="path" data-id="${p.id}"><span class="num">0${i+1}</span><span class="ico">${p.icon}</span><strong>${p.title}</strong><small>Inizia il tuo percorso ↗</small></button>`).join('');document.querySelectorAll('.path').forEach(b=>b.onclick=()=>start(b.dataset.id))}
function start(id){path=P.find(p=>p.id===id);idx=0;answers=[];$('pathTitle').textContent=path.title;$('symbol').textContent=path.icon;show('questionScreen');drawQuestion()}
function drawQuestion(){let q=path.q[idx];$('counter').textContent=`DOMANDA ${String(idx+1).padStart(2,'0')} DI 06`;$('percent').textContent=`${Math.round((idx+1)/6*100)}%`;$('bar').style.width=`${(idx+1)/6*100}%`;$('question').textContent=q[0];$('hint').textContent=q[1]?'Scegli la risposta che più ti rappresenta.':'Non cercare la soluzione perfetta. Pensa a un primo passo possibile.';$('answers').innerHTML='';$('next').disabled=true;$('next').innerHTML=idx===5?'Concludi il percorso →':'Continua →';if(!q[1]){let t=document.createElement('textarea');t.placeholder='Scrivi liberamente...';t.value=answers[idx]||'';t.oninput=()=>$('next').disabled=!t.value.trim();$('answers').append(t);$('next').disabled=!t.value.trim()}else q[1].forEach(v=>{let b=document.createElement('button');b.className='option';b.textContent=v;b.onclick=()=>{answers[idx]=v;document.querySelectorAll('.option').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');$('next').disabled=false};if(answers[idx]===v)b.classList.add('selected');$('answers').append(b)})}
$('next').onclick=()=>{if(!path.q[idx][1]){let v=$('answers').querySelector('textarea').value.trim();if(!v)return;answers[idx]=v}if(idx<5){idx++;drawQuestion()}else finish()};
async function finish(){
 const f=F[path.id];
 const fallback={
  headline:f[0],intro:f[1],insight:f[2],reframe:f[3],
  action:f[4]+(answers[5]?'\n\nLa tua riflessione: “'+answers[5]+'”':''),
  closing:f[5],source:'fallback'
 };
 let feedback=fallback;
 const endpoint=(window.COCCOLAI_CONFIG&&window.COCCOLAI_CONFIG.apiUrl)||'';
 if(endpoint){
  $('headline').textContent='Sto preparando il tuo momento di chiarezza…';
  $('intro').textContent='COCCOLAI sta mettendo in relazione le tue risposte.';
  $('insight').textContent='Un momento, per favore.';
  $('reframe').textContent='';
  $('action').textContent='';
  $('closing').textContent='';
  show('resultScreen');
  try{
   const controller=new AbortController();
   const timeout=setTimeout(()=>controller.abort(),18000);
   const response=await fetch(endpoint.replace(/\/$/,'')+'/feedback',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({path:{id:path.id,title:path.title},questions:path.q.map(q=>q[0]),answers}),
    signal:controller.signal
   });
   clearTimeout(timeout);
   if(!response.ok) throw new Error('Servizio AI non disponibile');
   const data=await response.json();
   if(!data||!['headline','intro','insight','reframe','action','closing'].every(k=>typeof data[k]==='string'&&data[k].trim())) throw new Error('Risposta AI incompleta');
   feedback={...data,source:'ai'};
  }catch(err){
   feedback=fallback;
  }
 }
 $('headline').textContent=feedback.headline;
 $('intro').textContent=feedback.intro;
 $('insight').textContent=feedback.insight;
 $('reframe').textContent=feedback.reframe;
 $('action').textContent=feedback.action;
 $('closing').textContent=feedback.closing;
 const old=$('aiStatus'); if(old) old.remove();
 const status=document.createElement('p');status.id='aiStatus';status.className='ai-status';
 status.textContent=feedback.source==='ai'?'✦ Feedback personalizzato con AI':'✦ Feedback di sicurezza COCCOLAI';
 $('resultScreen').querySelector('.center').append(status);
 rating=0;document.querySelectorAll('.stars button').forEach(b=>b.classList.remove('active'));
 $('comment').value='';$('save').disabled=true;
 result={path:path.title,date:new Date().toISOString(),answers,feedbackSource:feedback.source};
 show('resultScreen');
}
document.querySelectorAll('.stars button').forEach(b=>b.onclick=()=>{rating=+b.dataset.n;document.querySelectorAll('.stars button').forEach(x=>x.classList.toggle('active',+x.dataset.n<=rating));$('save').disabled=false});
function store(withRating){let all=JSON.parse(localStorage.getItem('coccolaiHistory')||'[]');all.unshift({...result,feedback:withRating?{rating,comment:$('comment').value.trim()}:null});localStorage.setItem('coccolaiHistory',JSON.stringify(all));result=null;alert('Grazie. Il tuo percorso è stato salvato in questo browser.');show('homeScreen')}
$('save').onclick=()=>store(true);$('skip').onclick=()=>store(false);$('back').onclick=()=>show('homeScreen');$('home').onclick=e=>{e.preventDefault();show('homeScreen')};$('historyBtn').onclick=history;$('historyBack').onclick=()=>show('homeScreen');
function history(){let a=JSON.parse(localStorage.getItem('coccolaiHistory')||'[]');$('history').innerHTML=a.length?a.map(x=>`<div class="historyrow"><strong>${x.path}</strong><small>${new Date(x.date).toLocaleDateString('it-IT')}</small><b>${x.feedback?.rating?'★'.repeat(x.feedback.rating):'—'}</b></div>`).join(''):'<p class="lead">Non hai ancora completato un percorso. Quando vorrai, COCCOLAI sarà qui.</p>';show('historyScreen')}
drawPaths();