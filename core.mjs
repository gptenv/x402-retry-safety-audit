export function auditPaidRetries(input){
 if(!Array.isArray(input.attempts)||input.attempts.length<1||input.attempts.length>500)throw new Error('attempts must contain 1 to 500 events');
 const attempts=input.attempts.map((e,index)=>{if(!/^[a-f0-9]{64}$/i.test(e.intent_hash??''))throw new Error(`attempts[${index}].intent_hash must be a SHA-256 hex digest`);if(!['quoted','signed','settled','timeout','failed','unknown'].includes(e.status))throw new Error(`attempts[${index}].status is invalid`);return {...e,index,intent_hash:e.intent_hash.toLowerCase()};}).sort((a,b)=>Date.parse(a.occurred_at||'')-Date.parse(b.occurred_at||'')||a.index-b.index);
 const map=new Map();for(const e of attempts){const a=map.get(e.intent_hash)||[];a.push(e);map.set(e.intent_hash,a);}const findings=[];
 for(const [hash,events] of map){const txs=new Set(events.filter(e=>e.status==='settled'&&typeof e.transaction_hash==='string').map(e=>e.transaction_hash.toLowerCase()));const unknown=events.some(e=>['timeout','unknown'].includes(e.status));const noKey=events.some(e=>!e.idempotency_key);
  if(txs.size>1)findings.push({severity:'critical',code:'MULTIPLE_SETTLEMENTS_SAME_INTENT',intent_hash:hash,transaction_hashes:[...txs],event_indexes:events.map(e=>e.index)});
  else if(unknown&&noKey&&events.some(e=>e.status==='signed'))findings.push({severity:'high',code:'RETRY_AFTER_UNKNOWN_WITHOUT_IDEMPOTENCY',intent_hash:hash,event_indexes:events.map(e=>e.index)});
  if(events.some(e=>e.status==='settled')&&events.some(e=>e.status==='failed'))findings.push({severity:'high',code:'CONFLICTING_SETTLEMENT_AND_FAILURE',intent_hash:hash,event_indexes:events.map(e=>e.index)});
 }
 return {event_count:attempts.length,intent_count:map.size,findings,retry_safety:findings.some(f=>f.severity==='critical')?'confirmed_duplicate_charge':findings.length?'needs_review':'no_risk_found_in_supplied_events',limitations:['Submitted trace values are not independently checked against a chain or facilitator.','A clean result does not prove retry safety if events are missing.']};
}
