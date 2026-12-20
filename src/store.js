"use strict";
// ChainlyPay store: wallet balances + transfers mirror of the demo model.
function createStore(){
  const wallets=new Map();
  const ensure=(id,name)=>{if(!wallets.has(id))wallets.set(id,{id,name:name||id,balance:0,txs:[]});return wallets.get(id)};
  let seq=0;
  const push=(w,icon,title,amount,kind)=>{w.balance+=amount;
    const tx={id:"CP"+(++seq),at:new Date().toISOString(),icon,title,amount,balance:w.balance,kind};
    w.txs.unshift(tx);return tx};
  return {
    ensure,
    topupFromBank(id,name,amount,ref){
      if(!(amount>0)) throw new Error("invalid amount");
      const w=ensure(id,name);
      if(ref&&w.txs.some(t=>t.id===ref)) return {wallet:w,duplicate:true};
      const tx=push(w,"🏦","Isi saldo dari ChainlyBank",amount,"topup"); if(ref)tx.id=ref;
      return {wallet:w,tx};
    },
    transfer(fromId,toId,toName,amount){
      const from=ensure(fromId); if(!(amount>0)) throw new Error("invalid amount");
      if(from.balance<amount) throw new Error("insufficient balance");
      const to=ensure(toId,toName);
      const out=push(from,"🔁","Transfer ke "+to.name, -amount,"transfer");
      push(to,"💸","Transfer masuk dari "+from.name, amount,"transfer");
      return {from,to,tx:out};
    },
    payMarketplace(id,orderId,amount){
      const w=ensure(id); if(w.balance<amount) throw new Error("insufficient balance");
      return push(w,"🛍️","ChainlyMarketplace #"+orderId,-amount,"marketplace");
    },
    toBank(id,acctName,amount){
      const w=ensure(id); if(w.balance<amount) throw new Error("insufficient balance");
      return push(w,"🏛️","Transfer ke ChainlyBank a.n. "+acctName,-amount,"bank");
    },
    stats(id){const w=ensure(id);
      return {balance:w.balance,masuk:w.txs.filter(t=>t.amount>0).reduce((a,t)=>a+t.amount,0),
        keluar:-w.txs.filter(t=>t.amount<0).reduce((a,t)=>a+t.amount,0),txs:w.txs.length}}
  };
}
module.exports={createStore};
