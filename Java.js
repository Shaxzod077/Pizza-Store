// Tabs
  const tabNodes = document.querySelectorAll('#tabs [role="tab"]');
  const items = document.querySelectorAll('#grid article');

  function showCategory(cat){
    items.forEach(it=>{
      const c = it.dataset.category;
      it.style.display = (c === cat) ? '' : 'none';
    });
  }

  tabNodes.forEach(tab=>{
    tab.addEventListener('click', ()=>{
      tabNodes.forEach(t=> t.removeAttribute('data-active'));
      tab.setAttribute('data-active','true');
      showCategory(tab.dataset.tab);
    });
    tab.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault(); tab.click();
      }
    });
  });

  // initial show
  const activeTab = document.querySelector('#tabs [data-active="true"]') || document.getElementById('tab-pizza');
  showCategory(activeTab.dataset.tab);

  renderCart();
  
