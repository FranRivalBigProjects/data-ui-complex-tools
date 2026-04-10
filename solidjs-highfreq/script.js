const res=document.getElementById('res');
function run(){
  const txt=document.getElementById('input').value || '';
  const rows=parseInt(document.getElementById('rows').value||'0',10);
  const lines = txt ? txt.split('\n').length : 0;
  const total = lines + rows;
  const est = (total/1000).toFixed(2);
  res.innerText = 'Items: ' + total + '\nEstimated render cost: ' + est + ' ms (simulated)';
}