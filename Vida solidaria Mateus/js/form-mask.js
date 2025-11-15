(function(){
  function maskCPF(v){return v.replace(/\D/g,'').slice(0,11).replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2')}
  function maskTel(v){v=v.replace(/\D/g,'').slice(0,11); if(v.length>10){return v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3')} return v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3')}
  function maskCEP(v){return v.replace(/\D/g,'').slice(0,8).replace(/(\d{5})(\d{1,3})/,'$1-$2')}
  document.addEventListener('input', function(e){
    var t=e.target; if(!t) return;
    if(t.id==='cpf') t.value=maskCPF(t.value);
    if(t.id==='telefone') t.value=maskTel(t.value);
    if(t.id==='cep') t.value=maskCEP(t.value);
  }, false);
})();