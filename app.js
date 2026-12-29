(() => {
  const modal = document.getElementById('orderModal');
  const form = document.getElementById('orderForm');
  let selected = {plan:'',price:0};
  const money = n => new Intl.NumberFormat('vi-VN').format(n) + 'đ';
  document.querySelectorAll('.order').forEach(button => button.addEventListener('click', () => {
    selected = {plan:button.dataset.plan,price:Number(button.dataset.price)};
    document.getElementById('modalTitle').textContent = selected.plan;
    document.getElementById('modalPrice').textContent = money(selected.price);
    modal.classList.add('show'); modal.setAttribute('aria-hidden','false');
  }));
  const close = () => {modal.classList.remove('show');modal.setAttribute('aria-hidden','true');};
  document.getElementById('closeModal').addEventListener('click',close);
  modal.addEventListener('click',e=>{if(e.target===modal)close();});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const data = new FormData(form);
    const order = {id:'LG'+Date.now().toString().slice(-9),plan:selected.plan,price:selected.price,name:String(data.get('name')).trim(),contact:String(data.get('contact')).trim(),note:String(data.get('note')).trim(),status:'Chờ tư vấn',createdAt:new Date().toISOString()};
    const orders = JSON.parse(localStorage.getItem('lg_demo_orders') || '[]');
    orders.unshift(order); localStorage.setItem('lg_demo_orders',JSON.stringify(orders));
    alert('Đã ghi nhận yêu cầu demo! Mã đơn: '+order.id+'. Dữ liệu chỉ lưu trên trình duyệt hiện tại; chưa có thanh toán hay gửi đơn lên máy chủ.');
    form.reset(); close();
  });
})();